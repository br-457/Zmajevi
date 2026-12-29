# Zmajevi

[English](#english) · [Slovenščina](#slovenščina)

## English

> [!WARNING]
> **Experimental hardware status.** The current release's generated machine commands have not been verified on a modified printer. Do not execute them on physical hardware. Heating/cooling status, homing, movement clearance, starting and ending position, firmware state, and Z limits are not verified; overheating, fire or collisions are possible. The [editor-review branch](https://github.com/br-457/Zmajevi/tree/editor-review-v0.5.5) provides improved artwork editing, a machine-risk review, and non-executable reports only. Software tests do not certify physical safety.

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

---

## Slovenščina

> [!WARNING]
> **Eksperimentalno stanje strojne opreme.** Strojni ukazi trenutne izdaje na predelanem tiskalniku niso preverjeni. Ne izvajajte jih na fizični napravi. Gretje in hlajenje, začetni položaj, fizični odmiki, začetni in končni premiki, stanje strojne programske opreme in omejitve Z niso preverjeni; mogoči so pregrevanje, požar ali trki. [Razvojna veja urejevalnika](https://github.com/br-457/Zmajevi/tree/editor-review-v0.5.5) ponuja izboljšano urejanje risb, pregled strojnih tveganj in samo neizvedljiva poročila. Programsko testiranje ne potrjuje fizične varnosti.

**Odprtokodni urejevalnik risb za 3D-plotter in namizna aplikacija za Windows.**

Zmajevi je moj projekt ploterja s pisalom. Moja ločena zasnova držala za pisalo je namenjena tiskalnikoma Bambu Lab P1S in P1P, vendar je **program Zmajevi zasnovan za širok nabor tiskalnikov**, ne samo za ta dva modela. Vključuje več profilov tiskalnikov in podpira delovne površine po meri. Datoteke držala za pisalo niso vključene v ta repozitorij.

Želel sem ustvariti preprost in razumljiv program, ki uporabniku hkrati omogoča dovolj nadzora nad videzom risbe.

Urejevalnik deluje brez internetne povezave in je na voljo kot namizna aplikacija za Windows ali kot samostojna datoteka HTML.

[**Prenos za Windows**](https://github.com/br-457/Zmajevi/releases/download/v0.5.4/Zmajevi-v0.5.4-Windows-x64.exe) · [Najnovejša izdaja](https://github.com/br-457/Zmajevi/releases/tag/v0.5.4) · [Prijava napake](https://github.com/br-457/Zmajevi/issues)

### Funkcije

- **Besedilo in pisave:** spreminjanje pisave, višine črk, razmika med črkami in vrsticami ter uvoz lastnih pisav.
- **Orodja za risanje:** uvoz datotek SVG, ustvarjanje vzorcev ter izbira med obrisi in zapolnjenimi črkami.
- **Urejanje risbe:** premikanje, spreminjanje velikosti in vrtenje objektov. Posamezne črke imajo lahko določen ali naključen zasuk.
- **Delovna površina:** izbira profila tiskalnika ali vnos lastnih dimenzij. Predogled risbe in njenega položaja na delovni površini.
- **Pregled mej risbe:** prikaz izrazitejše črtkane meje pred izvozom. To je samo vizualni pregled zasnove, ne preverjanje začetnega položaja ali fizičnega prostora. Med pregledom G-koda ni na voljo.
- **Vmesnik:** preklop med svetlim in temnim načinom ter angleščino in slovenščino.

### Kako začeti

#### Namizna aplikacija za Windows

Najnovejša različica je **v0.5.4**. Gre za prenosno aplikacijo za 64-bitni Windows z lastnim oknom, zato ne odpira običajnega spletnega brskalnika.

Datoteko EXE prenesi s [strani izdaje](https://github.com/br-457/Zmajevi/releases/tag/v0.5.4). Ločena namestitev in uporabniški račun nista potrebna. Windows različica je prestala avtomatske teste urejevalnika in zagona, vključno s preverjanjem jezika, teme, predogleda risbe, profilov P1P/P1S in pregleda mej risbe.

#### Različica za brskalnik

Če želiš uporabljati HTML različico, prenesi izvorno kodo iz tega repozitorija kot ZIP, razširi arhiv in v sodobnem brskalniku odpri datoteko [`index.html`](index.html).

### Uporaba

1. **Odpri urejevalnik.** Izberi slovenščino ali angleščino ter želeno barvno temo.
2. **Izberi vsebino.** Uporabi Text za besedilo, SVG za uvoz vektorske risbe ali Patterns za izbiro vgrajenega vzorca.
3. **Uredi risbo.** Prilagodi pisavo, višino črk, razmike, polnilo obrisov ali zasuk. Na predogledu lahko risbo tudi izbereš, premakneš in spremeniš njeno velikost.
4. **Izberi delovno površino.** Profila P1S in P1P uporabljata nazivno delovno površino 256 × 256 mm. Na voljo so tudi drugi profili in mere po meri. Predogled ne preverja fizičnih odmikov tiskalnika ali dosega pisala.
5. **Predoglej risbo.** Vizualno preveri zasnovo in uporabi kontrole predvajanja za prikaz poti risanja.
6. **Preglej mejo risbe (neobvezno).** V razdelku Export izberi Drawing boundary review. Poudarjena črtkana črta predstavlja območje risbe, ne dejanskih fizičnih omejitev tiskalnika z nameščenim dodatkom. Funkcija ne spreminja strojne programske opreme ali postopka določanja začetnega položaja ter ne izračunava razdalje med držalom pisala in dejansko tiskalno glavo. G-koda v tem načinu ni na voljo.
7. **Izvozi risbo.** Ko je pripravljena, jo shrani kot SVG.

Zmajevi je neodvisen programski projekt brez omejitve na določeno znamko tiskalnikov. Profili opisujejo nazivne dimenzije in ne zagotavljajo fizičnega dosega pisala ali združljivosti z vsemi tiskalniki.

### Zakaj Windows prikazuje opozorilo SmartScreen?

Zmajevi je nov projekt, njegova izvršljiva datoteka za Windows pa še ni digitalno podpisana. Microsoft Defender SmartScreen preverja ugled prenesenih aplikacij in njihovih izdajateljev. Zato lahko Windows prikaže opozorilo **"Windows protected your PC."**

Opozorilo ni isto kot potrjena protivirusna zaznava. Z datoteko je vseeno treba ravnati previdno. Ne izklapljaj varnostne zaščite in ne zaganjaj datoteke, ki je bila prepoznana kot grožnja.

Izdaja vključuje [kontrolno vsoto SHA-256](https://github.com/br-457/Zmajevi/releases/download/v0.5.4/SHA256SUMS.txt), s katero lahko preveriš, ali se prenesena datoteka ujema z objavljeno izdajo. Ujemanje kontrolne vsote ne zagotavlja varnosti. Več informacij najdeš v [Microsoftovi razlagi ugleda SmartScreen](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation).

### Struktura projekta

| Datoteka ali mapa | Namen |
| --- | --- |
| [index.html](index.html) | Celoten urejevalnik risb za plotter. |
| [desktop/](desktop/) | Namizna aplikacija Electron. |
| [package.json](package.json) | Podatki o aplikaciji in konfiguracija gradnje. |
| [tests/](tests/) | Testi jezika, teme, geometrije risbe in načina pregleda. |
| [.github/workflows/](.github/workflows/) | Avtomatizirana gradnja in objava Windows različice. |

### Razvoj

Za delo z izvorno kodo potrebuješ Node.js. Namesti odvisnosti projekta in zaženi namizno aplikacijo:

```bash
npm install
npm start
```

Zagon testov:

```bash
npm test
```

Gradnja prenosne različice za Windows:

```bash
npm run build:win
```

### Različica 0.5.4

HTML urejevalniku in namizni aplikaciji dodaja neobvezen pregled mej risbe s slovenskimi in angleškimi oznakami. Obstoječe območje risanja je mogoče prikazati z izrazitejšo črtkano črto. To ni zaščita pred fizičnimi trki. Ločeni CAD model držala za pisalo ne vsebuje referenčnega modela dejanske tiskalne glave, zato fizični odmiki tiskalnikov P1S/P1P niso preverjeni. Postopek določanja začetnega položaja tiskalnika ostaja nespremenjen.

### Trenutno stanje

Zmajevi je moj osebni odprtokodni projekt. Trenutna različica je na voljo za prenos in uporabo v obstoječi obliki. Ni določenega urnika posodobitev.

Če imaš predlog ali najdeš napako, lahko odpreš GitHub issue. Dobrodošli so tudi prispevki k izvorni kodi.

### Licenca

Zmajevi je objavljen pod [licenco MIT](LICENSE).
