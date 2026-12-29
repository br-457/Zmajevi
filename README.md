# Zmajevi

**An offline design editor for pen-plotter artwork.**

[English](#english) · [Slovenščina](#slovenscina)

> [!WARNING]
> The editor creates artwork and reports, not machine commands. Modified printer hardware is unverified and may overheat, catch fire or collide.
>
> Urejevalnik ustvarja risbe in poročila, ne strojnih ukazov. Predelana strojna oprema ni preverjena; mogoči so pregrevanje, požar ali trki.

## English

Zmajevi brings text, patterns and SVG drawings together in a simple workspace. I built it to make creating and editing plotter artwork easier, with millimeter-based layout and an offline desktop experience.

### Features

- Text with single-line and outline fonts, adjustable sizing, spacing and letter rotation.
- Custom TTF, OTF, WOFF and stroke-font imports, with font deduplication.
- SVG import with physical sizing, compact arc parsing, local references and partial-import notices.
- Drag, resize, rotate, center and fit artwork on a configurable design area.
- Drawing-boundary preview, rounded SVG line caps and animated path playback.
- Undo/redo, automatic local project saving and project-file import/export.
- SVG output and a JSON artwork report with version, nominal profile, dimensions, path statistics and review information.
- English and Slovenian, light and dark themes, and accessible input labels.

### Getting started

Open [index.html](index.html) in a current desktop browser. Create text, import an SVG or choose a pattern. Edit the artwork in the preview, select a design area, and use the Export panel to save an SVG, artwork report or project.

Windows test builds are available in [GitHub Actions](https://github.com/br-457/Zmajevi/actions). The app runs in its own offline window. This branch is a development preview and does not replace the published release.

### Development

Run `npm test` for editor regression tests. The Windows workflow builds and tests the packaged Electron app.

## Slovenscina

Zmajevi združuje besedilo, vzorce in SVG-risbe v preprostem urejevalniku.

- Nastavljive pisave, velikosti, razmiki in zasuki črk.
- Uvoz SVG z ohranjenimi fizičnimi merami in pregledom izpuščene vsebine.
- Premikanje, spreminjanje velikosti, vrtenje in poravnava risb.
- Samodejno shranjevanje, razveljavitev, predogled animacije in izvoz SVG/JSON.
- Svetli in temni način ter slovenščina in angleščina.

Odpri [index.html](index.html) v namiznem brskalniku. Preizkusne Windows gradnje so dosegljive v [GitHub Actions](https://github.com/br-457/Zmajevi/actions).

## License

[MIT](LICENSE)
