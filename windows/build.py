#!/usr/bin/env python3
"""Build a reproducible Windows x86-64 PE launcher with GNU binutils.

Uses Python 3 and GNU as, ld, nm, objcopy. No downloaded dependencies.
The Windows GUI launcher embeds index.html byte-for-byte, saves it under
%LOCALAPPDATA%/Zmajevi, then opens it in the default browser.
"""
from pathlib import Path
import shutil
import struct
import subprocess
import tempfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUTPUT = ROOT / 'Zmajevi-Windows-x64.exe'
FILE_ALIGNMENT = 0x200
SECTION_ALIGNMENT = 0x1000


def align(n, step):
    return (n + step - 1) & ~(step - 1)


def run(*args, cwd):
    return subprocess.check_output(args, cwd=cwd)


with tempfile.TemporaryDirectory() as working:
    work = Path(working)
    shutil.copyfile(ROOT / 'index.html', work / 'index.html')
    for key, value in {
        'env': 'LOCALAPPDATA',
        'folder': r'\Zmajevi',
        'file': r'\Zmajevi-v0.5.1.html',
        'open': 'open',
        'title': 'Zmajevi',
        'error': 'Could not open Zmajevi. You can also open index.html in your browser.',
    }.items():
        (work / f'{key}.bin').write_bytes((value + '\0').encode('utf-16le'))
    (work / 'layout.ld').write_text('''ENTRY(entry)
SECTIONS {
  . = 0x1000;
  .text : { *(.text) }
  . = ALIGN(0x1000);
  .rdata : { *(.rdata) }
  . = ALIGN(0x1000);
  .data : { *(.data) }
  . = ALIGN(0x1000);
  .reloc : { *(.reloc) }
  /DISCARD/ : { *(.note*) *(.comment*) *(.eh_frame*) }
}
''')
    run('as', '--64', '-o', 'launcher.o', str(HERE / 'launcher.S'), cwd=work)
    run('ld', '-T', 'layout.ld', '--build-id=none', '-o', 'linked.elf', 'launcher.o', cwd=work)
    syms = {}
    for line in run('nm', '-n', 'linked.elf', cwd=work).decode().splitlines():
        parts = line.split()
        if len(parts) == 3:
            syms[parts[2]] = int(parts[0], 16)
    sec_names = ['.text', '.rdata', '.data', '.reloc']
    sec_chars = [0x60000020, 0x40000040, 0xC0000040, 0x42000040]
    sec = []
    # The ELF linker supplies section RVAs; parse the ELF64 section table.
    elf = (work / 'linked.elf').read_bytes()
    shoff = struct.unpack_from('<Q', elf, 40)[0]
    shentsize, shnum, shstrndx = struct.unpack_from('<HHH', elf, 58)
    headers = [struct.unpack_from('<IIQQQQIIQQ', elf, shoff + i*shentsize) for i in range(shnum)]
    names = headers[shstrndx]
    strings = elf[names[4]:names[4]+names[5]]
    sections = {strings[h[0]:].split(b'\0', 1)[0].decode(): h for h in headers}
    for name, flags in zip(sec_names, sec_chars):
        h = sections[name]
        payload = elf[h[4]:h[4]+h[5]]
        sec.append((name, h[3], payload, flags))
    assert syms['html_end'] - syms['html_start'] == (ROOT / 'index.html').stat().st_size
    assert (ROOT / 'index.html').read_bytes() in sec[1][2]
    headers_size = align(0x80 + 4 + 20 + 240 + 40*len(sec), FILE_ALIGNMENT)
    image_size = align(sec[-1][1] + len(sec[-1][2]), SECTION_ALIGNMENT)
    raw_sizes = [align(len(s[2]), FILE_ALIGNMENT) for s in sec]
    dos = bytearray(0x80)
    dos[:2] = b'MZ'
    struct.pack_into('<H', dos, 0x18, 0x40)
    struct.pack_into('<I', dos, 0x3c, 0x80)
    msg = b'This program requires Microsoft Windows.\r\n$'
    dos[0x40:0x40+len(msg)] = msg
    coff = struct.pack('<HHIIIHH', 0x8664, len(sec), 0, 0, 0, 240, 0x0022)
    opt = bytearray(240)
    struct.pack_into('<HBBIIIII', opt, 0, 0x20b, 1, 0, raw_sizes[0], sum(raw_sizes[1:]), 0, syms['entry'], sec[0][1])
    struct.pack_into('<QII', opt, 24, 0x140000000, SECTION_ALIGNMENT, FILE_ALIGNMENT)
    struct.pack_into('<HHHHHH', opt, 40, 6, 0, 0, 0, 6, 0)
    struct.pack_into('<IIIHH', opt, 52, 0, image_size, headers_size, 0, 0)  # subsystem below
    struct.pack_into('<IHH', opt, 64, 0, 2, 0x8160)  # GUI, ASLR, NX, high entropy VA
    struct.pack_into('<QQQQII', opt, 72, 0x100000, 0x1000, 0x100000, 0x1000, 0, 16)
    for directory, first, last in [(1, 'import_start', 'import_end'), (5, 'reloc_start', 'reloc_end'), (12, 'iat_start', 'iat_end')]:
        struct.pack_into('<II', opt, 112 + 8*directory, syms[first], syms[last]-syms[first])
    sht = bytearray()
    cursor = headers_size
    for (name, rva, payload, flags), raw_size in zip(sec, raw_sizes):
        sht += struct.pack('<8sIIIIIIHHI', name.encode().ljust(8, b'\0'), len(payload), rva, raw_size, cursor, 0, 0, 0, 0, flags)
        cursor += raw_size
    out = bytes(dos) + b'PE\0\0' + coff + bytes(opt) + bytes(sht)
    out = out.ljust(headers_size, b'\0')
    for (_, _, payload, _), raw_size in zip(sec, raw_sizes):
        out += payload.ljust(raw_size, b'\0')
    OUTPUT.write_bytes(out)
    print(f'Built {OUTPUT.name}: {len(out):,} bytes')
