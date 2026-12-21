# Last Mile OTX images: sources and licences

Every picture and logo in this folder, where it came from, and the terms it is used under. The cards that use them are listed in `src/app/content/otx.ts`. The delivery files are written by `scripts/prepare-otx-images.py` from originals kept in `assets/originals/`, which are not published.

Add a row here whenever a file is added to this folder.

## Industry pictures

All six are full-colour pictures supplied by the Founder on 2026-12-21, who confirmed the same day that Last Mile holds the rights to use them. Each is centre-cropped to 4:3 and resized; nothing is recoloured or redrawn. The originals are kept, as supplied, in `assets/originals/2026-12-otx/`.

| Files | Card | Original as supplied | Source and licence | Credit line |
| --- | --- | --- | --- | --- |
| `industry-automotive.jpg`, `industry-automotive-320/480/640.avif`, `.webp` | Automotive | `automotive-robot-line.webp`, 740 x 493 | To be recorded | To be recorded |
| `industry-brewing.jpg` | Brewing | `brewing-brewhouse-vessels.png`, 620 x 413 | To be recorded | To be recorded |
| `industry-chemicals.jpg` | Chemicals | `chemicals-plant-at-dusk.png`, 350 x 233 | To be recorded | To be recorded |
| `industry-dairy.jpg`, `industry-dairy-320/480/640.avif`, `.webp` | Dairy | `dairy-cow-and-calf.webp`, 1800 x 1200 | To be recorded | To be recorded |
| `industry-pharmaceuticals.jpg` | Pharmaceuticals | `pharmaceuticals-molecules.png`, 580 x 325 | To be recorded | To be recorded |
| `industry-water-and-wastewater.jpg` | Water and Wastewater | `water-treatment-basins.png`, 678 x 452 | To be recorded | To be recorded |

Where each picture came from, and the licence Last Mile holds for it, are still to be written into this table in place of "To be recorded". Four of the originals are narrower than 640 pixels (Brewing, Chemicals, Pharmaceuticals, Water and Wastewater) and are delivered once at their own width; originals at least 1,280 pixels wide would look sharper on phones.

## Company logos

| File | Card | Source | Licence | Credit line | Changes made |
| --- | --- | --- | --- | --- | --- |
| `company-larkhollow.png` | Larkhollow | The logo shown on the Larkhollow page in the Last Mile Metabase (`https://metabase.lastmileinc.ai/showcase-assets/larkhollow-logo.png`), used at the Founder's direction on 2026-12-21. Original kept as `assets/originals/2026-12-otx/larkhollow-logo.png`, 655 x 645 | To be recorded | To be recorded | Resized to 640 pixels wide |

## Makers' logos

Each logo is its maker's trade mark. On Wikimedia Commons each file is marked public domain for copyright purposes and carries a "Trademarked" notice: "This work includes material that may be protected as a trademark in some jurisdictions." The logos are shown whole and in their own colours; they are resized only, never recoloured, cropped or redrawn.

| File | Card | Source | Licence box on Commons | Credit line | Changes made |
| --- | --- | --- | --- | --- | --- |
| `oem-alfa-laval.png` | Alfa Laval | Wikimedia Commons, `AlfaLaval-Logo.svg`. File page: https://commons.wikimedia.org/wiki/File:AlfaLaval-Logo.svg Direct address: https://upload.wikimedia.org/wikipedia/commons/f/f4/AlfaLaval-Logo.svg Retrieved 2026-12-21 as the Commons 960-pixel PNG rendering, kept as `assets/originals/2026-12-otx/alfa-laval-logo-960.png` | Public domain; "Trademarked" restriction | None required | Resized to 640 pixels wide |
| `oem-gea.png` | GEA | Wikimedia Commons, `GEA Logo 2022.svg`. File page: https://commons.wikimedia.org/wiki/File:GEA_Logo_2022.svg Direct address: https://upload.wikimedia.org/wikipedia/commons/3/3c/GEA_Logo_2022.svg Retrieved 2026-12-21 as the Commons 960-pixel PNG rendering, kept as `assets/originals/2026-12-otx/gea-logo-2022-960.png` | Public domain; "Trademarked" restriction | None required | Resized to 640 pixels wide |
| `oem-krones.png` | Krones | Wikimedia Commons, `Krones Logo.svg`. File page: https://commons.wikimedia.org/wiki/File:Krones_Logo.svg Direct address: https://upload.wikimedia.org/wikipedia/commons/7/7e/Krones_Logo.svg Retrieved 2026-12-21 as the Commons 960-pixel PNG rendering, kept as `assets/originals/2026-12-otx/krones-logo-960.png` | Public domain: "This logo image consists only of simple geometric shapes or text. It does not meet the threshold of originality needed for copyright protection, and is therefore in the public domain." Plus the "Trademarked" notice | None required | Resized to 640 pixels wide |

## Hero picture

None yet; the slot is empty and the hero shows the title block alone. To add one, save it here (for example as `hero.svg`; 3:2, 1200 x 800), set `heroImage` to its path (`/images/otx/hero.svg`) and `heroImageAlt` to one sentence describing it in `src/app/content/otx.ts`, and record its source and licence here.

## Cards without a logo

These cards show a plain panel with the maker's name. To give one a logo, save the file here under the name below, put its path in the card's `image` field in `src/app/content/otx.ts`, and add its row above.

| Card | File name to use |
| --- | --- |
| KHS | `oem-khs.png` |
| Sidel | `oem-sidel.png` |
| SMI | `oem-smi.png` |

A logo should be a PNG with a transparent background, supplied or approved by its owner. An industry picture should be 4:3 and at least 1,280 pixels wide.
