A Hardware Studio to shape physical objects

<img src="../../mediaassets/thumbnails/hardware-studio.jpg" alt="Hardware Studio" class="large-image"/>

## Access Control - Fabman

<img src="https://shop.fabman.io/cdn/shop/products/V2_squared_530x@2x.jpg?v=1554803596" alt="Fabman Bridge" class="large-image"/>

Access to some of our machines / tools in the Hardware Studio is managed over [Fabman](https://fabman.io) (e.g. the laser cutter and soldering stations). Upon completion of a training (clicking on the button below the videos), we will automatically create your Fabman account in our Maker Universe. You will receive an email with a link to set your password and log in to Fabman. After that, you are ready to go and use our machines. To turn on the machines, you will need to use your smartphone and scan the QR code on the Fabman bridge (a little black box next to each machine). Alternatively you can now use your HPI key to sign into the bridge! Use the button below to create an account without completing a training yet or pair your key. If you have further questions feel free to contact us!

<div style="display:flex; gap:10px; flex-wrap:wrap;">
    <a class="button" href="https://access.maker.hpi.de/" target="_blank">Create a Fabman Account</a>
    <a class="button" href="https://access.maker.hpi.de/keyAssignment" target="_blank">Assign your HPI key to your Fabman Account</a>
</div>

**The following machines / tools require authentication over Fabman:**

| Machine / Tool | Mandatory Training |
|-|-|
| Laser Cutter | [How to Use the Laser Cutter](#how-to-use-the-laser-cutter) |
| Soldering Stations | [How to use the Soldering Station](#how-to-use-the-soldering-station) |
| Plotter | (No training required) |
| Textile Station | (No training required) |

**Workshops and Fabman:**

To attend a workshop, you will need a Fabman account, as it is required to log in at the Workshop Terminal located in the entry area. Access is available from 30 minutes before until 30 minutes after the scheduled workshop time. If you have any questions, feel free to reach out to our team, we are happy to help!


## Poster Prints

<iframe width="560" height="315" src="https://www.youtube.com/embed/OtVmBPOy3QA?si=bvUwEyUOJchU_tIv" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

The Plotter requires you to have a Fabman account in order to use it. Please make sure to create one using the button below.
Using your smartphone, or by assigning you HPI key to your Fabman account, you will be able to power on the plotter.

<a class="button" href="https://access.maker.hpi.de/" target="_blank">Create a Fabman Account</a>

## Label Printer: QL-820NWBc

This QL-820NWBc can print up to 62mm in width. If wider: You might change the orientation of the label in the software to fit the label on the printer.

You can use the printer via Wi-Fi (hpi-studios) and via USB. You can find the software on our Modeler Workstation.

Download:

- [MacOS](https://apps.apple.com/de/app/brother-p-touch-editor/id1453365242?mt=12)
- [Windows](https://support.brother.com/g/s/es/inst/de/index.htm?c=de&lang=de&navi=off&comple=on&redirect=on)

## 3D Printers
### Bambu A1 Mini
Use Bambu a1 Mini when you print small objects with a single filament.

### Bambu X1
Use Bambu X1x when you print large objects of up to 256 x 256 x 265 mm, or objects with up to four different types or filaments.

### Prusa XL
Use Prusa XL when you print large objects and / or objects with multiple filament types.

To use all features of the Prusa XL we recommend to use [Download: Prusa Slicer](https://www.prusa3d.com/en/page/prusaslicer_424/)
You can send jobs remotely with [prusa connect](https://connect.prusa3d.com/)

If you want to use various nozzle widths in one print, you need to use simplify 3d for slicing.
we have a profile for Prusa XL here:

??? "Printing with Vector Files"

    It's possible to import SVG files into the slicing software, give them a thickness (extrude) and 3d print them.
    This works in Pruse SLicer, Orca Slicer & Bambu Studio.

    Import your SVG file, the printer will directly show an extruded version with a height of 10mm.
    For creating small signs set Z-height to 2mm (uncheck uniform scale) and adjust XY scale as needed.

- [ ] import model in OrcaSlicer
- [ ] use "auto orient" to position model
- [ ] select textured PEI plate for PLA
- [ ] check if model needs support structure
- [ ] assign filament
- [ ] print on one of our printers
- [ ] tag printer with your name

??? "Alternative: Use Orca Slicer on your Laptop"
    https://github.com/SoftFever/OrcaSlicer

    Install with brew: `brew install orcaslicer`
    AUR: `orca-slicer`

??? "3D Print Online Ressources"

    https://www.printables.com/ <br />
    https://www.thingiverse.com/ <br />
    https://thangs.com/ <br />
    https://makerworld.com/

## 3D Modelling

### Blender

Blender is an open-source 3D modeling, animation, and rendering software. 

You can get access to Blender through our workstations in the Media Studio <br />
[Free Download](https://www.blender.org/download)<br />

### Autodesk Fusion

Parametric CAD software with a powerful CAM module.
Full version free to use with educational autodesk account.

### Rhinoceros 3d

Is a great extendable solution with fair student pricing and 3 months trial.
David who's here on Thursdays is an expert and will help you to get started. 

## 3D Scanning

### Shining3d Einstar

The EinStar is a structured light scanner with 0.1 mm resolution. 
It's good for portrait and object scans but requires a power outlet and isn't fully self-sufficient

[manual](https://support.einstar.com/support/solutions/articles/60000800205-einstar-user-manual)<br>
[software](https://docs.shining3d.com/exstar/1.0.6/en-us/install/)
Login Software - User: makeruniverse@hpi.de PW: Maker2025! 

### 3dMakerpro Seal

The Seal is a structured light scanner with a resolution of 0.01 mm, it works well for objects up to 300 mm.
We have the smart grip addon which can be used in combination with a smartphone to enable mobile scanning (e.g. our iPhone 14 pro)
We also have a turnatable for automated scans of small objects.

[software & manual](https://forum.jimumeta.com/home/help/download.html)

1.) Download **JMStudio** for Mac or Windows, or use one of the PCs in the Media Studio.<br />
1.1) No login needed - use **guestmode**<br />
2.) Import the **calibration file** (File > Import Calib) – choose **network download** and enter this serial: **JMS2003841**.<br />
3.) Optionally, scan without a computer using the **Smart Grip** with JMStudio Mobile App (iOS/Android, download from the link above).<br />
4.) To access scanned data on JMStudio desktop: File > Import from Device, then scan the QR code with the mobile app (both devices must be on the same WiFi network).


### recommended smartphone apps

**Scaniverse** free app for photogrammetry & gaussian splat scan [link](https://scaniverse.com/)<br>
**reality scan** free app for photogrammetry scan [link](https://www.realityscan.com/de)<br>
**Luma AI** free app for NeRF scans (neural radiance fields) [link](https://lumalabs.ai)<br>
**polycam** best paid app with many features [link](https://poly.cam)<br>

### desktop apps

open source phtogrammetry solution for Windows & linux [link](https://alicevision.org/view/meshroom.html)



## 3D Printing Software: Orca Slicer
The workstations in our Media Studio and our Hardware Studio offer access to Orca Slicer. Orca Slicer is your best option to prepare 3D prints.

## Electronic Workstation

### How to use the Soldering Station

<iframe width="560" height="315" src="https://www.youtube.com/embed/mrcoVMDm8TQ?si=wCLOkC2F15g1un5-" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

After you have watched the video, you can click the button below to finish the training and gain access to the soldering stations.

<a class="button training-btn" href="https://access.maker.hpi.de?training=2875">Finish Training</a>

### Soldering Basics

<iframe width="560" height="315" src="https://www.youtube.com/embed/IPNhoHG1Vk8?si=MaF7oI4FSIweDpfJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

### Multimeter

### Microscope

### Materials

## Textile Workstation

The Textile Workstation requires you to have a Fabman account in order to use it. Please make sure to create one using the button below.
Using your smartphone, or by assigning you HPI key to your Fabman account, you will be able to power on the workstation.

<a class="button" href="https://access.maker.hpi.de/" target="_blank">Create a Fabman Account</a>

### Sewing Station Part 1 / Fabric Basics & Preparation

<iframe width="560" height="315" src="https://www.youtube.com/embed/IbTu8bqhhN4?si=fCGSHkbb6hh5jlVY" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

### Sewing Station Part 2 / Threading the machine

<iframe width="560" height="315" src="https://www.youtube.com/embed/TaYJzNtdgf4?si=7uJzizazBxWlBbmZ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

### Sewing Station Part 3 // Introduction to Sewing

<iframe width="560" height="315" src="https://www.youtube.com/embed/lHvPy24lTf4?si=4-6iz1xlMLvrCKwu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Vinyl Plotter

<iframe width="560" height="315" src="https://www.youtube.com/embed/gsfU7QwTTSI?si=yuTa3wVDM7Ffiw64" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Laser Cutter

### How to Use the Laser Cutter

In this video David will show you how to use our laser cutter. He will explain the basics of the machine, safety precautions, and how to use the software by cutting a simple design.

<iframe width="560" height="315" src="https://www.youtube.com/embed/Jb2Sp960G6Y?si=Wp_ZsHUosVJCcuUp" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

The Laser Cutter Workstation is located in the small Hardware Studio next to the Trotec Laser Cutter.

[Laser Cutting Intro Slides](/docs/mediaassets/templates/laser-cutting-intro.pdf)

After you have watched the video, you can click the button below to finish the training and gain access to the laser cutter.

<a class="button training-btn" href="https://access.maker.hpi.de?training=2740">Finish Training</a>

<!-- Style and Script tags for the button to be disabled until user clicks on the video. -->

<style>
    .large-image {
        max-width: 200px;
        width: 100%;
    }

    .button {
        padding: 10px 15px;
        border: none;
        cursor: pointer;
        border-radius: 5px;
        font-size: 16px;
        background-color: #11639f;
        color: white !important;
    } 

    .btn-disabled {
        background-color:rgb(82, 139, 179);
        cursor: not-allowed;
        pointer-events:none;
    }
</style>

<script>
    document.querySelectorAll('.training-btn').forEach(button => {
        button.setAttribute('disabled', 'disabled');
        button.classList.add('btn-disabled');
    });

    function getNextAnchorElement(element) {
        let nextElement = element.nextElementSibling;

        while (nextElement) {
            // Check if the next element contains an <a> tag
            let anchor = nextElement.querySelector('a');
            if (anchor && anchor.classList.contains('training-btn')) {
                return anchor;
            }

            var tagName = nextElement.tagName;
            if (tagName == 'H1' || tagName == 'H2' || tagName == 'H3' || tagName == 'IFRAME') {
                return null;
            }

            nextElement = nextElement.nextElementSibling;
        }

        return null; // No next <a> element found
    }

    var monitor = setInterval(function(){
        var elem = document.activeElement;
        if(elem && elem.tagName == 'IFRAME'){
            var btn = getNextAnchorElement(elem);
            if (btn) {
                btn.removeAttribute('disabled');
                btn.classList.remove('btn-disabled');
            }
        }
    }, 100);
</script>
