# Zmajevi — editor review v0.5.5

[English](#english) · [Slovenščina](#slovenscina)

## English

This experimental branch of Zmajevi focuses on the offline artwork editor. It is intentionally separate from the published release. It does **not** generate machine commands, verify a printer attachment, or change firmware.

> [!WARNING]
> The editor cannot verify modified printer hardware. Do not execute unverified machine commands on a physical printer; overheating, fire or collisions are possible. This branch emits artwork and non-executable JSON reports only.

### What changed

- SVG import preserves CSS physical dimensions where defined (96 CSS pixels per inch). Artwork is centered without automatic resizing; Fit remains an explicit edit.
- Compact arc flags and local `<use>` references are accepted. Invalid paths are skipped individually. Hidden elements declared with SVG attributes or inline styles are skipped. Unsupported content and partial imports are listed; SVG export requires acknowledgement of the incomplete artwork.
- Stroke-font missing glyphs and emoji prevent artwork export. Outline-font glyphs are checked for empty/replacement-box renderings, but browser fallback means this is not a complete font-coverage guarantee.
- Reopening the same font reuses its existing imported record. The current project is autosaved locally when storage is available and restored on startup. A quota error is shown instead of silently claiming success.
- Undo/redo now handles text, design settings, artwork modes and imported SVG changes, in addition to geometric transforms.
- SVG exports have rounded line caps and joins. Playback and SVG file controls have bilingual accessible labels.
- A downloadable JSON artwork report includes the editor version, nominal design profile, design-area dimensions, drawing bounds, artwork settings, import warnings and path-length statistics. It is not G-code.
- A persistent bilingual machine-risk notice and a numbered audit in both the user interface and JSON report identify issues 1–9, 11–12 and 25 as unverified or inactive. No acknowledgement can enable machine commands.
- Very short artwork paths are reported using the SVG visual stroke width; this is a design preview, not a physical pen-mark guarantee.
- Screen playback uses eased animation with an eight-second display duration. Physical machine time is intentionally not estimated: the editor cannot verify accelerations, physical travel, firmware state or attachment clearance. The old Z/speed settings remain inactive.

### Scope and limitations

Items 1–9 in the reported issue list concern actual machine control. They are **not implemented** by this editor review. The branch does not generate executable machine commands. A visual boundary is not physical collision detection, and cooling, homing and parking are not verified. Items 11–12 are neutralized here because the legacy Z inputs are inactive; no machine-specific limits are inferred.

SVG support is intentionally limited to sanitized geometry, basic transformations and same-document references. External links, CSS selectors, text, images and advanced effects are not interpreted as vector paths. An import warning indicates partial artwork, not a physical safety check. A dimensionless SVG uses its SVG viewport. Rounded caps improve visual appearance only and do not guarantee physical mark size.

To inspect the editor, open `index.html` in a current desktop browser. The source runs offline. Save a project JSON or SVG from the Export panel. Local autosave depends on the browser's storage permissions and quota. No machine commands are generated.

### Tests

`npm test` runs the theme, geometry, SVG parser and artwork-review regression tests. The branch workflow also builds a Windows test artifact and runs browser-level checks in the packaged Electron renderer. No public binary release is published from this branch.

## Slovenscina

Ta razvojna različica izboljšuje urejevalnik risb Zmajevi, ne upravljanja tiskalnika. Ohranja fizično merilo SVG, podpira strnjene loke in lokalne sklice, izpusti skrite elemente ter prikaže opozorila pri delnem uvozu. Dodani so preverjanje znakov, samodejno lokalno shranjevanje, preprečevanje podvajanja pisav, razveljavitev besedila in nastavitev, dostopne oznake ter poročilo o risbi v JSON.

V programu je stalno dvojezično opozorilo pred nepreverjenim delovanjem in oštevilčen pregled strojnih tveganj. Opozorila na zelo kratke poteze veljajo za vizualni prikaz. Animacija je samo zaslonska, ne napoved časa tiskalnika. Strojni ukazi, homing, hlajenje, parkiranje, fizični odmiki in čas delovanja tiskalnika v tej različici niso potrjeni ali izvedeni. Stare Z-nastavitve so neaktivne. Razvojna veja ne spreminja objavljene izdaje.

## License

MIT — see [LICENSE](LICENSE).
