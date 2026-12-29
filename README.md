# Zmajevi

**An open-source offline pen-plotter design editor for Windows and the browser.**

[English](#english) · [Slovenščina](#slovenscina)

> [!WARNING]
> The published v0.5.4 machine-command output has not been validated on modified printer hardware. Do not execute it on a physical printer; overheating, fire or collisions are possible. The editor-review branch provides artwork and report export.
>
> Strojni ukazi objavljene izdaje v0.5.4 niso preverjeni na predelani strojni opremi. Ne izvajajte jih na fizičnem tiskalniku; mogoči so pregrevanje, požar ali trki. Razvojna veja omogoča izvoz risb in poročil.

## English

Zmajevi is my personal open-source pen plotter project. The software combines text, vector artwork and patterns in a straightforward offline workspace. My separate pen-holder design is intended for the Bambu Lab P1S and P1P, while the software's nominal design profiles cover multiple printer brands and custom sizes.

### Available versions

| Version | Description |
| --- | --- |
| [v0.5.5 editor review](https://github.com/br-457/Zmajevi/tree/editor-review-v0.5.5) | Improved artwork editor with SVG import, autosave, undo/redo and artwork reports. |
| [Windows test builds](https://github.com/br-457/Zmajevi/actions) | Automated builds and editor tests for the development branch. |
| [v0.5.4 release archive](https://github.com/br-457/Zmajevi/releases/tag/v0.5.4) | Previous published portable Windows desktop release. |

### Features

- **Text and typography:** single-line and outline fonts, imported fonts, letter height, letter and line spacing, fixed and random letter rotation.
- **Vector artwork:** SVG import, built-in patterns, outlines and hatch fill.
- **Design editing:** move, resize, rotate, center and fit artwork using a visual preview and millimeter-based dimensions.
- **Design profiles:** nominal work-area sizes and custom dimensions; drawing-boundary visualization.
- **Project workflow:** local autosave, project files, undo/redo and SVG/JSON export in the editor-review branch.
- **Interface:** English and Slovenian, light and dark themes, an offline browser editor and a standalone Windows desktop app.

### Usage

Open the [editor-review HTML file](https://github.com/br-457/Zmajevi/blob/editor-review-v0.5.5/index.html) from a local copy of the project in a modern desktop browser, or inspect a Windows test build. Choose Text, SVG or Patterns, edit your design, adjust the work area, preview the artwork and save the desired design file.

The Windows desktop app opens its own offline window. Builds are unsigned; Windows SmartScreen may show a reputation notification for an unfamiliar publisher. The published release includes a SHA-256 checksum for file-integrity comparison. Keep Windows security protection enabled.

### Development

The HTML editor contains the workspace and artwork functionality. Electron provides the Windows desktop shell. The automated test suite covers geometry, localization, themes and editor workflow; GitHub Actions builds and checks the Windows package.

## Slovenscina

Zmajevi je moj osebni odprtokodni projekt ploterja s pisalom. Program združuje besedilo, vzorce in vektorske risbe v urejevalniku brez internetne povezave. Moja ločena zasnova držala je namenjena tiskalnikoma Bambu Lab P1S in P1P, program pa vključuje nominalne profile več znamk in delovne površine po meri.

### Funkcije

- Pisave, velikost, razmiki in zasuki črk.
- Uvoz SVG, vzorci, obrisi in polnila.
- Premikanje, spreminjanje velikosti in vrtenje risb v predogledu.
- Nominalni profili, lastne mere in prikaz mej risbe.
- Samodejno shranjevanje, projektne datoteke, razveljavitev ter izvoz SVG in JSON v razvojni veji.
- Svetli in temni način ter slovenščina in angleščina.

[Razvojna različica](https://github.com/br-457/Zmajevi/tree/editor-review-v0.5.5) · [Preizkusne Windows gradnje](https://github.com/br-457/Zmajevi/actions) · [Arhiv izdaje v0.5.4](https://github.com/br-457/Zmajevi/releases/tag/v0.5.4)

### Uporaba

Odpri urejevalnik, izberi besedilo, SVG ali vzorec, uredi obliko in položaj risbe, nastavi mere delovne površine ter shrani datoteko z risbo.

## License

[MIT](LICENSE)
