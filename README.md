# Zmajevi

**An open-source 3D plotter design editor and Windows desktop app.**

Zmajevi is my project for creating text, drawings and patterns for a pen plotter. I wanted to make a program that is easy to understand, but still gives the user enough control over how a drawing looks.

The editor works offline and is available as a Windows desktop app or a standalone HTML file.

[**Download for Windows**](https://github.com/br-457/Zmajevi/releases/download/v0.5.2/Zmajevi-v0.5.2-Windows-x64.exe) · [Latest release](https://github.com/br-457/Zmajevi/releases/tag/v0.5.2) · [Report a bug](https://github.com/br-457/Zmajevi/issues)

## Features

- **Text and fonts:** change the font, letter height, letter spacing and line spacing, or import your own fonts.
- **Drawing tools:** import SVG files, create patterns and choose between letter outlines and filled letters.
- **Design editing:** move, resize and rotate objects using the editor. Individual letters can also have a fixed or random rotation.
- **Work area:** select a printer bed profile or enter custom dimensions. Preview your drawing and its position on the work area.
- **Interface:** switch between light and dark mode and between English and Slovenian.

## Getting started

### Windows desktop app

The latest version is **v0.5.2**. It is a portable app for 64-bit Windows with its own window, so it does not open your normal web browser.

Download the EXE from the [release page](https://github.com/br-457/Zmajevi/releases/tag/v0.5.2). No separate installer or account is required. The Windows build passed an automated startup test.

### Browser version

If you prefer the HTML version, download the source code as a ZIP from this repository, extract it, and open [`index.html`](index.html) in a modern browser.

## Why does Windows show a SmartScreen warning?

Zmajevi is a new project and the Windows executable is not digitally signed yet. Microsoft Defender SmartScreen checks the reputation of downloaded applications and their publishers. That is why Windows may show **"Windows protected your PC."**

This warning is not the same as a confirmed antivirus detection. The file should still be treated carefully. Do not disable your security protection or run a file that has been identified as a threat.

The release includes a [SHA-256 checksum](https://github.com/br-457/Zmajevi/releases/download/v0.5.2/SHA256SUMS.txt) to help verify that the downloaded file matches the published release. A matching checksum does not guarantee safety. For more information, see [Microsoft's explanation of SmartScreen reputation](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation).

## Project structure

| File or folder | Purpose |
| --- | --- |
| [index.html](index.html) | The complete plotter design editor. |
| [desktop/](desktop/) | The Electron desktop application. |
| [package.json](package.json) | App information and build configuration. |
| [tests/](tests/) | Tests for language and theme settings. |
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

## Current status

Zmajevi is still being developed. I plan to improve the editor, add more design options and fix problems as they are found.

If you have an idea or find a bug, you can open a GitHub issue. Contributions to the source code are also welcome.

## License

Zmajevi is released under the [MIT License](LICENSE).
