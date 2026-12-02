#!/usr/bin/env python3
"""Write smaller WebP copies of the Accountable Operations Loop artwork.

Usage:
    python3 scripts/prepare-loop-image.py

The full 1672x941 PNG is used by the interactive ring on /how-it-works. The
Industries page shows the same artwork at about 360 CSS pixels, so it gets
480w and 800w copies. The image is only resized.

Requires Pillow.
"""

from pathlib import Path

from PIL import Image

PLATFORM = Path(__file__).resolve().parents[1] / "public" / "images" / "platform"

with Image.open(PLATFORM / "accountable-operations-loop-v3.png") as source:
    image = source.convert("RGB")

for width in (480, 800):
    height = round(image.height * width / image.width)
    target = PLATFORM / f"accountable-operations-loop-v3-{width}.webp"
    image.resize((width, height), Image.LANCZOS).save(target, quality=86, method=6)
    print(f"{target.name}  {width}x{height}  {target.stat().st_size / 1024:.1f} KB")
