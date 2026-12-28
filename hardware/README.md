# Zmajevi P1S Pen Holder — Version 4

This folder contains the CAD concept of a pen holder for the Bambu Lab P1S. It is part of the Zmajevi project, but it is separate from the browser-based editor.

The idea was to have an adjustable design that could support different pens and to keep the main parts separate instead of including everything in one STL file.

**This is a CAD review version, not a tested or approved printer accessory.**

## Model preview

![Preview of the version 4 CAD concept](Zmajevi-P1S-v4-brez-napisa.png)

## Main parts

There are three main STL models. They are stored separately so each part can be inspected on its own.

| Part | Description |
| --- | --- |
| [Mount with spring-shaped section](STL-3-LO%C4%8CENI-DELI/01-mount-z-vzmetjo.stl) | The combined mounting body in the CAD concept. |
| [Pen holder](STL-3-LO%C4%8CENI-DELI/02-drzalo-pisala-BREZ-NAPISA.stl) | The holder with the original surface engraving removed. |
| [Separate screw](STL-3-LO%C4%8CENI-DELI/03-vijak-LOCENO.stl) | The separate screw model from the original design. |

The [CAD folder](CAD/) contains the complete STEP assembly and individual STEP parts. There are also [optional pen liner models](STL-OPTIONAL-PEN-LINERS/) with nominal diameters of 7, 9, and 11 mm. Their physical fit has not been tested.

## What changed in version 4?

Version 3 combined the main mount, side mount, latch and spring-shaped section into a single CAD body, while keeping the pen holder and screw separate. This concept fixes the original latch hinge in place, so it does not preserve the movement of that hinge.

In version 4, the change is limited to the pen holder. The recessed writing on its flat top surface was filled in. The outer dimensions of the holder stayed the same, and the mount and screw were carried over from version 3 without changes.

## What has been checked?

The CAD checks for version 4 confirmed that:

- All seven openings from the old engraved lettering were filled.
- No original material was removed from the holder.
- The holder's outer dimensions stayed the same.
- The added material did not overlap the mount.
- The three main STL meshes had no bad edges in the recorded mesh check.

The full results are available in [validation-v4.json](validation-v4.json) and the earlier [validation-v3.json](validation-v3.json).

## Known limitations

The original screw and holder still have a small calculated overlap of about 0.141 mm³ from the previous CAD review. Version 4 did not change that geometry.

The actual P1S toolhead and nozzle were not modeled in this assembly. Physical fit, moving clearances, strength, spring behavior, and mechanical movement have not been verified. This is why the files are provided for CAD review rather than as an accessory confirmed to work on a real printer.

No machine-ready G-code or installation instructions are provided for this hardware. A qualified review of the actual printer and the mechanical design is needed before physical use.

## Source and license

This design is adapted from [gtls64/p1s-pen-plotter](https://github.com/gtls64/p1s-pen-plotter), commit `086a4d56dc0a8af6294d29b299c900401b80a59d`. The original author and the MIT license are credited in [LICENSE-original.txt](LICENSE-original.txt). Removing the engraving does not remove that credit.

The CAD modifications and scripts are also offered under the MIT license.
