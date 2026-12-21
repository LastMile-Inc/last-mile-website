# Last Mile OTX images: sources and licences

Every picture and logo in this folder, where it came from, and the terms it is used under. The cards that use them are listed in `src/app/content/otx.ts`. The delivery files are written by `scripts/prepare-otx-images.py` from originals kept in `assets/originals/`, which are not published.

Add a row here whenever a file is added to this folder.

## Industry pictures

| Files | Card | Source | Licence | Credit line | Changes made |
| --- | --- | --- | --- | --- | --- |
| `industry-automotive.jpg`, `industry-automotive-320/480/640.avif`, `.webp` | Automotive | Last Mile's own concept illustration. Original: `assets/originals/2026-10-approved/Connected Automotive Assembly Line.png` | Last Mile property | None needed | Resized only |
| `industry-brewing.jpg`, `industry-brewing-320/480/640.avif`, `.webp` | Brewing | Wikimedia Commons, `2010.07.21.154023 Abfüllanlage Gerolstein.jpg`. File page: https://commons.wikimedia.org/wiki/File:2010.07.21.154023_Abf%C3%BCllanlage_Gerolstein.jpg Direct address: https://upload.wikimedia.org/wikipedia/commons/2/2b/2010.07.21.154023_Abf%C3%BCllanlage_Gerolstein.jpg Retrieved 2026-12-21. Original kept as `assets/originals/2026-12-otx/bottle-filling-line-gerolstein.jpg` | Public domain, as marked on the Commons file page. No credit is required | Not required. Photographer as named on Commons: Hermann Luyken | Cropped from 3:2 to 4:3 and toned to the site's blue palette (the photograph's own colours are green glass on a yellow floor). Camera data removed. Nothing redrawn |
| `industry-water-and-wastewater.jpg`, `industry-water-and-wastewater-320/480/640.avif`, `.webp` | Water and Wastewater | Last Mile's own concept illustration, also shown on `/platform`. Original: `assets/originals/2026-10-approved/Smart Water Treatment Plant Monitoring.png` | Last Mile property | None needed | Resized only |

The Commons description of the bottling photograph is: "Bottle filling plant of mineral water vendor Gerolsteiner Brunnen GmbH in Gerolstein, Germany". It shows glass bottles on a filling line. It is not a photograph of a brewery.

## Makers' logos

Each logo is its maker's trade mark. On Wikimedia Commons each file is marked public domain for copyright purposes and carries a "Trademarked" notice: "This work includes material that may be protected as a trademark in some jurisdictions." The logos are shown whole and in their own colours; they are resized only, never recoloured, cropped or redrawn.

| File | Card | Source | Licence box on Commons | Credit line | Changes made |
| --- | --- | --- | --- | --- | --- |
| `oem-alfa-laval.png` | Alfa Laval | Wikimedia Commons, `AlfaLaval-Logo.svg`. File page: https://commons.wikimedia.org/wiki/File:AlfaLaval-Logo.svg Direct address: https://upload.wikimedia.org/wikipedia/commons/f/f4/AlfaLaval-Logo.svg Retrieved 2026-12-21 as the Commons 960-pixel PNG rendering, kept as `assets/originals/2026-12-otx/alfa-laval-logo-960.png` | Public domain; "Trademarked" restriction | None required | Resized to 640 pixels wide |
| `oem-gea.png` | GEA | Wikimedia Commons, `GEA Logo 2022.svg`. File page: https://commons.wikimedia.org/wiki/File:GEA_Logo_2022.svg Direct address: https://upload.wikimedia.org/wikipedia/commons/3/3c/GEA_Logo_2022.svg Retrieved 2026-12-21 as the Commons 960-pixel PNG rendering, kept as `assets/originals/2026-12-otx/gea-logo-2022-960.png` | Public domain; "Trademarked" restriction | None required | Resized to 640 pixels wide |
| `oem-krones.png` | Krones | Wikimedia Commons, `Krones Logo.svg`. File page: https://commons.wikimedia.org/wiki/File:Krones_Logo.svg Direct address: https://upload.wikimedia.org/wikipedia/commons/7/7e/Krones_Logo.svg Retrieved 2026-12-21 as the Commons 960-pixel PNG rendering, kept as `assets/originals/2026-12-otx/krones-logo-960.png` | Public domain: "This logo image consists only of simple geometric shapes or text. It does not meet the threshold of originality needed for copyright protection, and is therefore in the public domain." Plus the "Trademarked" notice | None required | Resized to 640 pixels wide |

## Hero picture

None yet; the slot is empty and the hero shows the title block alone. To add one, save it here (for example as `hero.svg`; 3:2, 1200 x 800), set `heroImage` to its path (`/images/otx/hero.svg`) and `heroImageAlt` to one sentence describing it in `src/app/content/otx.ts`, and record its source and licence here.

## Cards without a picture or logo

These cards show a plain panel with the name. To give one a picture, save the file here under the name below, put its path in the card's `image` field in `src/app/content/otx.ts`, and add its row above.

| Card | File name to use |
| --- | --- |
| Chemicals | `industry-chemicals.jpg` |
| Dairy | `industry-dairy.jpg` |
| Pharmaceuticals | `industry-pharmaceuticals.jpg` |
| KHS | `oem-khs.png` |
| Sidel | `oem-sidel.png` |
| SMI | `oem-smi.png` |

An industry picture should be 4:3 and at least 640 pixels wide. A logo should be a PNG with a transparent background, supplied or approved by its owner.
