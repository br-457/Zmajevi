# Zmajevi

Open-source visual editor for pen-plotter artwork. / Odprtokodni vizualni urejevalnik risb za risalnik.

## Aplikacija / Application — v0.5.1

Odpri [`index.html`](index.html) v sodobnem brskalniku. Aplikacija deluje lokalno in brez namestitve. Podpira slovenščino in angleščino, svetli in temni način, tipografijo, uvoz pisav in SVG, vzorce, transformacije, naključne zasuke črk in predogled poti. V v0.5.1 je odpravljena napaka pri preklopu jezika in barvne teme.

Open `index.html` in a modern browser. No installation or server is needed. The theme and language regression can be checked with `node tests/theme.test.cjs`. This version is supplied as HTML source, not a Windows EXE.

## Hardware — P1S v4 (CAD concept)

- [`hardware/README.md`](hardware/README.md): dokumentacija, izvor in znane omejitve / documentation, provenance and known limitations.
- `hardware/CAD/`: STEP sestav in posamezni deli / STEP assembly and separate parts.
- `hardware/STL-3-LOČENI-DELI/`: trije ločeni modeli / three separate models.
- `hardware/STL-OPTIONAL-PEN-LINERS/`: dodatni vložki / optional liners.

**CAD review only.** Physical compatibility, clearances, strength and movement have not been verified. This is not a validated printer modification. No machine-ready G-code or installation instructions are provided for this hardware.

## License / Licenca

MIT. The hardware is adapted from [gtls64/p1s-pen-plotter](https://github.com/gtls64/p1s-pen-plotter) (commit `086a4d56dc0a8af6294d29b299c900401b80a59d`). The original attribution and notice are retained in [`hardware/LICENSE-original.txt`](hardware/LICENSE-original.txt). No manufacturer affiliation is implied.
