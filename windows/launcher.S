/* Windows x64 launcher for the original offline Zmajevi HTML app.
 * It writes only the embedded app to a per-user folder and opens that file.
 * Microsoft x64 ABI: arguments in RCX/RDX/R8/R9, 32-byte shadow space.
 */
.intel_syntax noprefix
.section .text,"ax"
.global entry
entry:
    and rsp, -16
    sub rsp, 80
    lea rcx, [rip + env_name]
    lea rdx, [rip + path_buffer]
    mov r8d, 1024
    call QWORD PTR [rip + iat_GetEnvironmentVariableW]
    test eax, eax
    jz error
    cmp eax, 970
    ja error
    lea rcx, [rip + path_buffer]
    lea rdx, [rip + folder_suffix]
    call QWORD PTR [rip + iat_lstrcatW]
    lea rcx, [rip + path_buffer]
    xor edx, edx
    call QWORD PTR [rip + iat_CreateDirectoryW]
    lea rcx, [rip + path_buffer]
    lea rdx, [rip + file_suffix]
    call QWORD PTR [rip + iat_lstrcatW]
    lea rcx, [rip + path_buffer]
    mov edx, 0x40000000
    mov r8d, 1
    xor r9d, r9d
    mov QWORD PTR [rsp + 32], 2
    mov QWORD PTR [rsp + 40], 0x80
    mov QWORD PTR [rsp + 48], 0
    call QWORD PTR [rip + iat_CreateFileW]
    cmp rax, -1
    je error
    mov rbx, rax
    mov rcx, rbx
    lea rdx, [rip + html_start]
    mov r8d, html_end - html_start
    lea r9, [rsp + 56]
    mov DWORD PTR [rsp + 56], 0
    mov QWORD PTR [rsp + 32], 0
    call QWORD PTR [rip + iat_WriteFile]
    test eax, eax
    jz close_error
    cmp DWORD PTR [rsp + 56], html_end - html_start
    jne close_error
    mov rcx, rbx
    call QWORD PTR [rip + iat_CloseHandle]
    test eax, eax
    jz error
    xor ecx, ecx
    lea rdx, [rip + open_verb]
    lea r8, [rip + path_buffer]
    xor r9d, r9d
    mov QWORD PTR [rsp + 32], 0
    mov QWORD PTR [rsp + 40], 1
    call QWORD PTR [rip + iat_ShellExecuteW]
    cmp rax, 32
    jbe error
    xor ecx, ecx
    call QWORD PTR [rip + iat_ExitProcess]
close_error:
    mov rcx, rbx
    call QWORD PTR [rip + iat_CloseHandle]
error:
    xor ecx, ecx
    lea rdx, [rip + error_text]
    lea r8, [rip + app_title]
    mov r9d, 0x10
    call QWORD PTR [rip + iat_MessageBoxW]
    mov ecx, 1
    call QWORD PTR [rip + iat_ExitProcess]
    ud2

/* Build script generates UTF-16LE strings and embeds the exact HTML bytes. */
.section .rdata,"a"
.balign 2
env_name: .incbin "env.bin"
folder_suffix: .incbin "folder.bin"
file_suffix: .incbin "file.bin"
open_verb: .incbin "open.bin"
app_title: .incbin "title.bin"
error_text: .incbin "error.bin"
.balign 8
.global html_start, html_end
html_start: .incbin "index.html"
html_end:

/* PE imports: descriptor table, lookup tables, name entries, and IAT.
 * The linker assigns RVAs, not absolute virtual addresses.
 */
.section .data,"aw"
.balign 8
.global import_start, import_end, iat_start, iat_end
import_start:
    .long lookup_kernel, 0, 0, name_kernel, iat_kernel
    .long lookup_shell, 0, 0, name_shell, iat_shell
    .long lookup_user, 0, 0, name_user, iat_user
    .long 0, 0, 0, 0, 0
import_end:
.balign 8
lookup_kernel:
    .quad hint_GetEnvironmentVariableW, hint_lstrcatW, hint_CreateDirectoryW, hint_CreateFileW, hint_WriteFile, hint_CloseHandle, hint_ExitProcess, 0
lookup_shell:
    .quad hint_ShellExecuteW, 0
lookup_user:
    .quad hint_MessageBoxW, 0
iat_start:
iat_kernel:
iat_GetEnvironmentVariableW: .quad hint_GetEnvironmentVariableW
iat_lstrcatW: .quad hint_lstrcatW
iat_CreateDirectoryW: .quad hint_CreateDirectoryW
iat_CreateFileW: .quad hint_CreateFileW
iat_WriteFile: .quad hint_WriteFile
iat_CloseHandle: .quad hint_CloseHandle
iat_ExitProcess: .quad hint_ExitProcess
    .quad 0
iat_shell:
iat_ShellExecuteW: .quad hint_ShellExecuteW
    .quad 0
iat_user:
iat_MessageBoxW: .quad hint_MessageBoxW
    .quad 0
iat_end:
name_kernel: .asciz "KERNEL32.dll"
name_shell: .asciz "SHELL32.dll"
name_user: .asciz "USER32.dll"
.macro hint sym
    .balign 2
    hint_\sym: .short 0
    .asciz "\sym"
.endm
hint GetEnvironmentVariableW
hint lstrcatW
hint CreateDirectoryW
hint CreateFileW
hint WriteFile
hint CloseHandle
hint ExitProcess
hint ShellExecuteW
hint MessageBoxW
.balign 16
path_buffer: .zero 2048

/* Position-independent image: no absolute addresses need relocation. */
.section .reloc,"a"
.global reloc_start, reloc_end
reloc_start:
    .long 0x1000, 12
    .short 0, 0
reloc_end:
