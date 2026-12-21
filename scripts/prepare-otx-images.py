#!/usr/bin/env python3
"""Prepare the public delivery files for the Last Mile OTX front door (/otx).

Usage:
    python3 scripts/prepare-otx-images.py

Originals stay in assets/originals/ and are never published. Each industry
picture is centre-cropped to 4:3 and written to public/images/otx/ as an
optimized `<basename>.jpg`; an original at least 640 pixels wide also gets
`<basename>-<width>.avif|webp` copies, the same naming as the product views.
Pictures are in full colour and are never enlarged, recoloured or redrawn.

Makers' logos are written as one transparent PNG each and are resized only.

Sources, licences and credit lines are in public/images/otx/SOURCES.md.

Requires Pillow 11.3+ (built-in AVIF and WebP support).
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ORIGINALS = ROOT / "assets" / "originals"
OUTPUT_DIR = ROOT / "public" / "images" / "otx"

OTX = "2026-12-otx"

# Width of the picture area is at most about 350 CSS pixels (one card per row on a phone).
WIDTHS = (320, 480, 640)
FALLBACK_WIDTH = 640
ASPECT = (4, 3)

PICTURES = [
    {"source": "automotive-robot-line.webp", "basename": "industry-automotive"},
    {"source": "brewing-brewhouse-vessels.png", "basename": "industry-brewing"},
    {"source": "chemicals-plant-at-dusk.png", "basename": "industry-chemicals"},
    {"source": "dairy-cow-and-calf.webp", "basename": "industry-dairy"},
    {"source": "pharmaceuticals-molecules.png", "basename": "industry-pharmaceuticals"},
    {"source": "water-treatment-basins.png", "basename": "industry-water-and-wastewater"},
]

LOGO_WIDTH = 640
LOGOS = [
    {"source": "larkhollow-logo.png", "basename": "company-larkhollow"},
    {"source": "alfa-laval-logo-960.png", "basename": "oem-alfa-laval"},
    {"source": "gea-logo-2022-960.png", "basename": "oem-gea"},
    {"source": "krones-logo-960.png", "basename": "oem-krones"},
]


def crop_to_aspect(image: Image.Image) -> Image.Image:
    """Centre crop to 4:3. An image that is already 4:3 is returned unchanged."""
    width, height = image.size
    target_height = width * ASPECT[1] // ASPECT[0]
    if target_height <= height:
        top = (height - target_height) // 2
        return image.crop((0, top, width, top + target_height))
    target_width = height * ASPECT[0] // ASPECT[1]
    left = (width - target_width) // 2
    return image.crop((left, 0, left + target_width, height))


def write_picture(entry: dict) -> None:
    with Image.open(ORIGINALS / OTX / entry["source"]) as source:
        image = crop_to_aspect(source.convert("RGB"))
    # Never enlarged: an original narrower than the fallback width is delivered once, at its own width.
    widths = list(WIDTHS) if image.width >= FALLBACK_WIDTH else []
    for width in widths:
        resized = image.resize((width, width * ASPECT[1] // ASPECT[0]), Image.Resampling.LANCZOS)
        base = OUTPUT_DIR / f"{entry['basename']}-{width}"
        resized.save(base.with_suffix(".webp"), format="WEBP", quality=90, method=6)
        resized.save(base.with_suffix(".avif"), format="AVIF", quality=78, speed=4)
    fallback_width = min(FALLBACK_WIDTH, image.width)
    fallback = image.resize((fallback_width, fallback_width * ASPECT[1] // ASPECT[0]), Image.Resampling.LANCZOS)
    fallback.save(OUTPUT_DIR / f"{entry['basename']}.jpg", format="JPEG", quality=88, optimize=True, progressive=True)
    print(f"{entry['basename']}: {image.width}x{image.height} -> {', '.join(str(width) for width in widths) or 'fallback only'}; fallback {fallback_width}")


def write_logo(entry: dict) -> None:
    with Image.open(ORIGINALS / OTX / entry["source"]) as source:
        image = source.convert("RGBA")
    width = min(LOGO_WIDTH, image.width)
    height = round(image.height * width / image.width)
    resized = image.resize((width, height), Image.Resampling.LANCZOS)
    resized.save(OUTPUT_DIR / f"{entry['basename']}.png", format="PNG", optimize=True)
    print(f"{entry['basename']}: {width}x{height}")


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for entry in PICTURES:
        write_picture(entry)
    for entry in LOGOS:
        write_logo(entry)


if __name__ == "__main__":
    main()
