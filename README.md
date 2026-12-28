# Zmajevi

Zmajevi is a free and open-source project for creating drawings with a pen plotter.

## About the project

I wanted to make a program that is simple enough to use without spending a lot of time learning how it works, but still has enough options to create different designs. The idea is to have one place where you can add text, import a drawing, change its size and position, and see what the finished design might look like.

The program runs directly in a web browser. It does not need an account, a server, or a complicated installation. I also wanted the project to be open source so other people can look at the code, change it, and suggest improvements.

## What can you do with Zmajevi?

| Feature | Description |
| --- | --- |
| Text editor | Write your own text and change the font, letter height, letter spacing, and line spacing. |
| Custom fonts | Import your own supported font files instead of only using the included fonts. |
| Letter outlines and fill | Choose between outline letters and letters filled with lines. |
| SVG and patterns | Import an SVG drawing or create a pattern inside the editor. |
| Resize and move | Select the design and drag the handles to change its size, shape, or position. |
| Rotation | Rotate the whole design or give individual letters a fixed or random angle. |
| Drawing preview | See the drawing and its paths on the virtual work area before exporting. |
| Custom work area | Choose a printer profile or enter custom dimensions. |
| Light and dark mode | Switch between two color themes. |
| Languages | Use the interface in English or Slovenian. |

## Download the Windows desktop app

**[Zmajevi v0.5.2 — Windows desktop release](https://github.com/br-457/Zmajevi/releases/tag/v0.5.2)**

Download `Zmajevi-v0.5.2-Windows-x64.exe` from the release. It is a standalone portable desktop app with its own window, not a shortcut or a launcher for your normal web browser. It includes the editor and its rendering engine, so no additional browser or internet connection is required to use it.

If the release is not available yet, the build status is shown on the [Actions page](https://github.com/br-457/Zmajevi/actions). The executable is unsigned.


### Windows security and download verification

The Windows desktop release is currently unsigned. Microsoft Defender SmartScreen may show a reputation warning for new or unsigned software. A reputation warning is not the same as a confirmed antivirus malware detection, and the warning should not be ignored. If Windows reports a threat, do not run the file.

The official release includes a [SHA-256 checksum file](https://github.com/br-457/Zmajevi/releases/download/v0.5.2/SHA256SUMS.txt). To verify the downloaded EXE without executing it, open PowerShell in its download folder and run:

```powershell
Get-FileHash .\Zmajevi-v0.5.2-Windows-x64.exe -Algorithm SHA256
```

Expected SHA-256: `40b26ed736a608d679381f09f867ed2879d369045991ebffc265314c86408acc`.

A matching checksum verifies that the file matches the published release. It does not prove that the file is safe or remove a SmartScreen warning. Do not disable Defender or SmartScreen. A future release needs a valid code-signing certificate and established publisher reputation; see [Microsoft's guidance on SmartScreen reputation](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation).

## Getting started in a browser

1. Download the project using the green **Code** button and choose **Download ZIP**.
2. Extract the downloaded ZIP folder.
3. Open [`index.html`](index.html) in a modern web browser.
4. Start creating and experimenting with your own designs.

You can also use the standalone HTML version without an installer on any operating system with a modern browser.

## Project files

| File or folder | What's inside |
| --- | --- |
| [index.html](index.html) | The complete Zmajevi editor, version 0.5.1. |
| [desktop](desktop/) | The desktop app source code. |
| [package.json](package.json) | Desktop app dependencies and packaging settings. |
| [Windows build workflow](.github/workflows/windows-desktop.yml) | Builds and tests the Windows EXE. |
| [tests](tests/) | A test for language and theme settings. |

## Current version

**Zmajevi v0.5.2**

Version 0.5.2 adds a real desktop app with its own window. It keeps the editor from version 0.5.1, including the fix for the light and dark mode label when switching between languages.

For those interested in the code, the theme and language regression test can be run with Node.js:

```bash
node tests/theme.test.cjs
```

This checks the theme and language logic using a simulated document. It is not a full browser test.

## Build the desktop app

To work on the desktop version, install Node.js and run:

```bash
npm install
npm start
```

On Windows, build the portable EXE with:

```bash
npm run build:win
```

The packaged executable will be in the `dist` folder. GitHub Actions also builds it on a Windows runner, runs the editor tests, checks that the packaged desktop app opens correctly, and publishes the release if the checks pass.

## Ideas for the future

Some things that could be improved in future versions:

- More built-in fonts and patterns.
- Improvements to the drawing preview and editing tools.
- Better project saving and loading.

These are ideas, not features that are already finished.

## Contributing

If you find a bug or have an idea for a useful feature, feel free to open an issue on GitHub. You can also create your own fork of the project and submit a pull request if you want to improve the code.

## Credits and license

The project is released under the [MIT License](LICENSE).

