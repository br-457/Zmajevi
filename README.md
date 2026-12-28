# Zmajevi

Zmajevi is a free and open-source project for creating drawings with a pen plotter. It includes a small design program and a separate 3D model of a pen holder concept for the Bambu Lab P1S.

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

## Getting started

1. Download the project using the green **Code** button and choose **Download ZIP**.
2. Extract the downloaded ZIP folder.
3. Open [`index.html`](index.html) in a modern web browser.
4. Start creating and experimenting with your own designs.

The current version is a standalone HTML app. You do not need to install additional software to open it. A Windows EXE is not included in this version.

## The 3D model

The hardware folder contains a three-part CAD concept for an adjustable pen holder for the P1S. The three main parts are a mount with a spring-shaped section, a pen holder, and a separate screw. There are also optional models for different pen sizes.

![Preview of the three-part CAD concept](hardware/Zmajevi-P1S-v4-brez-napisa.png)

The 3D models are separate from the software. STL files are useful for viewing the model in a slicer, while STEP files allow the design to be inspected and edited in CAD software.

This is still a CAD concept, not a fully tested printer accessory. The actual fit, part strength, spring behavior, and clearances have not been verified on a real P1S. The model should be reviewed by someone experienced with printer hardware before any physical use.

See the [hardware documentation](hardware/README.md) for the details, original source, and current limitations.

## Project files

| File or folder | What's inside |
| --- | --- |
| [index.html](index.html) | The complete Zmajevi editor, version 0.5.1. |
| [hardware/CAD](hardware/CAD/) | The STEP assembly and separate CAD model files. |
| [hardware/STL](hardware/STL-3-LO%C4%8CENI-DELI/) | The three main STL parts. |
| [Optional pen liners](hardware/STL-OPTIONAL-PEN-LINERS/) | Additional CAD concept parts. |
| [Hardware documentation](hardware/README.md) | Information about the model and its limitations. |
| [tests](tests/) | A test for language and theme settings. |

## Current version

**Zmajevi v0.5.1**

This version fixes a problem where the light and dark mode label could become incorrect when switching between English and Slovenian. The selected theme and language now stay in sync.

For those interested in the code, the theme and language regression test can be run with Node.js:

```bash
node tests/theme.test.cjs
```

This checks the theme and language logic using a simulated document. It is not a full browser or hardware test.

## Ideas for the future

Some things that could be improved in future versions:

- A desktop app for Windows.
- More built-in fonts and patterns.
- Improvements to the drawing preview and editing tools.
- Better project saving and loading.
- More testing and documentation for the CAD concept.

These are ideas, not features that are already finished.

## Contributing

If you find a bug or have an idea for a useful feature, feel free to open an issue on GitHub. You can also create your own fork of the project and submit a pull request if you want to improve the code.

## Credits and license

The project is released under the [MIT License](LICENSE).

The hardware concept is based on the open-source [P1S Pen Plotter by gtls64](https://github.com/gtls64/p1s-pen-plotter), using commit `086a4d56dc0a8af6294d29b299c900401b80a59d`. The original [MIT license and credit](hardware/LICENSE-original.txt) are included in this repository.

Zmajevi is an independent project and is not affiliated with Bambu Lab.
