# Zmajevi

**An open-source 3D plotter design editor and Windows desktop app.**

Zmajevi is my pen plotter project. My separate pen holder design is for the Bambu Lab P1S and P1P, but the **Zmajevi software is designed for a wide range of printers**, not just those two models. It includes several printer profiles and supports custom work areas. The pen holder files are not included in this repository.

I wanted to make a program that is easy to understand, but still gives the user enough control over how a drawing looks.

The editor works offline and is available as a Windows desktop app or a standalone HTML file.

[**Download for Windows**](https://github.com/br-457/Zmajevi/releases/download/v0.5.4/Zmajevi-v0.5.4-Windows-x64.exe) · [Latest release](https://github.com/br-457/Zmajevi/releases/tag/v0.5.4) · [Report a bug](https://github.com/br-457/Zmajevi/issues)

## Features

- **Text and fonts:** change the font, letter height, letter spacing and line spacing, or import your own fonts.
- **Drawing tools:** import SVG files, create patterns and choose between letter outlines and filled letters.
- **Design editing:** move, resize and rotate objects using the editor. Individual letters can also have a fixed or random rotation.
- **Work area:** select a printer bed profile or enter custom dimensions. Preview your drawing and its position on the work area.
- **Drawing boundary review:** show a more prominent dashed design boundary before export. This is a visual design check only, not a homing or physical clearance check. G-code is unavailable during review.
- **Interface:** switch between light and dark mode and between English and Slovenian.

## Getting started

### Windows desktop app

The latest version is **v0.5.4**. It is a portable app for 64-bit Windows with its own window, so it does not open your normal web browser.

Download the EXE from the [release page](https://github.com/br-457/Zmajevi/releases/tag/v0.5.4). No separate installer or account is required. The Windows build passed automated editor and desktop startup tests, including language, theme, drawing preview, P1P/P1S profiles and drawing boundary review.

### Browser version

If you prefer the HTML version, download the source code as a ZIP from this repository, extract it, and open [`index.html`](index.html) in a modern browser.

## Usage

1. **Open the editor.** Choose English or Slovenian and your preferred color theme.
2. **Choose your content.** Use Text to write something, SVG to import a vector drawing, or Patterns to select a built-in design.
3. **Edit your design.** Adjust the font, letter height, spacing, outline fill or rotation. You can also select and drag the design on the preview to change its position and size.
4. **Select the work area.** The P1S and P1P profiles use a nominal 256 × 256 mm design area. Other profiles and custom sizes are also available. The preview does not verify physical printer clearances or pen reach.
5. **Preview your artwork.** Check the design visually and use the playback controls to see the drawing path.
6. **Review the drawing boundary (optional).** In the Export section, select Drawing boundary review. The highlighted dashed line represents the design area, not the physical limits of a printer with an attachment. This feature does not alter printer firmware or homing, and it does not calculate the distance between a pen holder and the real toolhead. G-code is unavailable in this review mode.
7. **Export the design.** Save the artwork as an SVG when it is ready.

Zmajevi is an independent software project. It is not limited to a particular printer brand. The work area profiles describe nominal dimensions, not guaranteed physical pen reach or compatibility with every printer.

## Why does Windows show a SmartScreen warning?

Zmajevi is a new project and the Windows executable is not digitally signed yet. Microsoft Defender SmartScreen checks the reputation of downloaded applications and their publishers. That is why Windows may show **"Windows protected your PC."**

This warning is not the same as a confirmed antivirus detection. The file should still be treated carefully. Do not disable your security protection or run a file that has been identified as a threat.

The release includes a [SHA-256 checksum](https://github.com/br-457/Zmajevi/releases/download/v0.5.4/SHA256SUMS.txt) to help verify that the downloaded file matches the published release. A matching checksum does not guarantee safety. For more information, see [Microsoft's explanation of SmartScreen reputation](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation).

## Project structure

| File or folder | Purpose |
| --- | --- |
| [index.html](index.html) | The complete plotter design editor. |
| [desktop/](desktop/) | The Electron desktop application. |
| [package.json](package.json) | App information and build configuration. |
| [tests/](tests/) | Tests for language, theme settings, drawing geometry and the review mode. |
| [.github/workflows/](.github/workflows/) | Automated Windows build and release process. |

## Development

If you want to work on the source code, you will need Node.js. Install the project dependencies and start the desktop app:

```bash
npm install
npm start
```

To run the tests:

```bash
npm test
```

To build the portable Windows version:

```bash
npm run build:win
```

## Version 0.5.4

Adds an optional drawing boundary review to the HTML editor and desktop app, with English and Slovenian labels. The existing drawing area can be displayed with a more prominent dashed line. It is not a physical collision safeguard. The separate pen holder CAD does not include a reference model of the actual printer toolhead, so actual P1S/P1P clearance is not verified. Printer homing is unchanged.

## Current status

Zmajevi is my personal open-source project. The current version is available to download and use as it is. There is no fixed update schedule.

If you have an idea or find a bug, you can open a GitHub issue. Contributions to the source code are also welcome.

## License

Zmajevi is released under the [MIT License](LICENSE).
