#!/usr/bin/env python3
"""Prepare the public delivery files for the Last Mile OTX front door (/otx).

Usage:
    python3 scripts/prepare-otx-images.py

Originals stay in assets/originals/ and are never published. Each card picture
is written to public/images/otx/ as `<basename>-<width>.avif|webp` plus an
optimized `<basename>.jpg`, the same naming as the product views. Makers'
logos are written as one transparent PNG each.

Card pictures are 4:3. The two Last Mile concept illustrations are only
resized. The bottling photograph is a third-party public-domain file whose own
colours (green glass, yellow floor) are outside the site palette, so it is
cropped to 4:3 and toned from ink through blue-grey to white; nothing in it is
redrawn.

Makers' logos are resized only: never recoloured, cropped or redrawn.

Sources, licences and credit lines are in public/images/otx/SOURCES.md.

Requires Pillow 11.3+ (built-in AVIF and WebP support).
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
ORIGINALS = ROOT / "assets" / "originals"
OUTPUT_DIR = ROOT / "public" / "images" / "otx"

APPROVED = "2026-10-approved"
OTX = "2026-12-otx"

# Width of the picture area is at most about 350 CSS pixels (one card per row on a phone).
WIDTHS = (320, 480, 640)
FALLBACK_WIDTH = 640
ASPECT = (4, 3)

# Approved palette (src/styles/last-mile-system.css).
INK = "#263244"
BLUE_GREY = "#5E8FAF"
SURFACE = "#FFFFFF"

PICTURES = [
    {"dir": APPROVED, "source": "Connected Automotive Assembly Line.png", "basename": "industry-automotive"},
    {"dir": OTX, "source": "bottle-filling-line-gerolstein.jpg", "basename": "industry-brewing", "tone": True},
    {"dir": APPROVED, "source": "Smart Water Treatment Plant Monitoring.png", "basename": "industry-water-and-wastewater"},
]

LOGO_WIDTH = 640
LOGOS = [
    {"dir": OTX, "source": "alfa-laval-logo-960.png", "basename": "oem-alfa-laval"},
    {"dir": OTX, "source": "gea-logo-2022-960.png", "basename": "oem-gea"},
    {"dir": OTX, "source": "krones-logo-960.png", "basename": "oem-krones"},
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


def tone(image: Image.Image) -> Image.Image:
    """Map the photograph's tones onto the site palette: ink, blue-grey, white."""
    gray = ImageOps.autocontrast(ImageOps.grayscale(image), cutoff=(0.5, 0.5))
    return ImageOps.colorize(gray, black=INK, mid=BLUE_GREY, white=SURFACE, midpoint=118)


def write_picture(entry: dict) -> None:
    with Image.open(ORIGINALS / entry["dir"] / entry["source"]) as source:
        image = crop_to_aspect(source.convert("RGB"))
    if entry.get("tone"):
        image = tone(image)
    for width in WIDTHS:
        resized = image.resize((width, width * ASPECT[1] // ASPECT[0]), Image.Resampling.LANCZOS)
        base = OUTPUT_DIR / f"{entry['basename']}-{width}"
        resized.save(base.with_suffix(".webp"), format="WEBP", quality=90, method=6)
        resized.save(base.with_suffix(".avif"), format="AVIF", quality=78, speed=4)
        if width == FALLBACK_WIDTH:
            resized.save(OUTPUT_DIR / f"{entry['basename']}.jpg", format="JPEG", quality=88, optimize=True, progressive=True)
    print(f"{entry['basename']}: {image.width}x{image.height} -> {', '.join(str(width) for width in WIDTHS)}")


def write_logo(entry: dict) -> None:
    with Image.open(ORIGINALS / entry["dir"] / entry["source"]) as source:
        image = source.convert("RGBA")
    height = round(image.height * LOGO_WIDTH / image.width)
    resized = image.resize((LOGO_WIDTH, height), Image.Resampling.LANCZOS)
    resized.save(OUTPUT_DIR / f"{entry['basename']}.png", format="PNG", optimize=True)
    print(f"{entry['basename']}: {LOGO_WIDTH}x{height}")


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for entry in PICTURES:
        write_picture(entry)
    for entry in LOGOS:
        write_logo(entry)


if __name__ == "__main__":
    main()
