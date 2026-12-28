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

## Download

**Windows (64-bit): [Download Zmajevi-Windows-x64.exe](https://github.com/br-457/Zmajevi/raw/main/Zmajevi-Windows-x64.exe)**

The Windows EXE is a small, portable launcher. It contains the same editor as the HTML version, extracts it to your local application folder, and opens it in your default web browser. It does not need a separate installer or an internet connection to run the editor.

The executable is unsigned and has been checked for the correct Windows x64 file format and embedded content. It has not yet been run on a real Windows computer.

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
| [Zmajevi-Windows-x64.exe](Zmajevi-Windows-x64.exe) | Portable launcher for 64-bit Windows. |
| [windows](windows/) | Open-source launcher and build script. |
| [tests](tests/) | A test for language and theme settings. |

## Current version

**Zmajevi v0.5.1**

This version fixes a problem where the light and dark mode label could become incorrect when switching between English and Slovenian. The selected theme and language now stay in sync.

For those interested in the code, the theme and language regression test can be run with Node.js:

```bash
node tests/theme.test.cjs
```

This checks the theme and language logic using a simulated document. It is not a full browser test.

## Build the Windows launcher

On a Linux x86-64 build environment with Python 3 and GNU binutils, run:

```bash
python3 windows/build.py
```

This produces `Zmajevi-Windows-x64.exe` from the exact contents of `index.html` without third-party dependencies. The source code is in `windows/launcher.S` and `windows/build.py`.

## Ideas for the future

Some things that could be improved in future versions:

- A native desktop window instead of the browser-based launcher.
- More built-in fonts and patterns.
- Improvements to the drawing preview and editing tools.
- Better project saving and loading.

These are ideas, not features that are already finished.

## Contributing

If you find a bug or have an idea for a useful feature, feel free to open an issue on GitHub. You can also create your own fork of the project and submit a pull request if you want to improve the code.

## Credits and license

The project is released under the [MIT License](LICENSE).

