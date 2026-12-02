#!/usr/bin/env python3
"""Write smaller WebP copies of the Accountable Operations Loop artwork.

Usage:
    python3 scripts/prepare-loop-image.py

The full 1672x941 PNG is used by the interactive ring on /how-it-works and is
not changed. The Industries page shows the ring at about 300 CSS pixels on a
light gridded band, with no box around it. For that it uses the "on-light"
copies written here: the artwork's pale grey backdrop is lifted to white (a
white-point adjustment, nothing is redrawn) so that the page can blend it into
the band behind it with `mix-blend-mode: multiply`.

Requires Pillow.
"""

from pathlib import Path

from PIL import Image

PLATFORM = Path(__file__).resolve().parents[1] / "public" / "images" / "platform"

# The backdrop measures about (228, 230, 237) at its darkest corners; scaling by
# 255 / that value takes the whole backdrop to white and leaves the ring's tones in proportion.
BACKDROP = (228, 230, 237)

with Image.open(PLATFORM / "accountable-operations-loop-v3.png") as source:
    image = source.convert("RGB")

red, green, blue = image.split()
on_light = Image.merge("RGB", tuple(
    channel.point(lambda value, level=level: min(255, round(value * 255 / level)))
    for channel, level in zip((red, green, blue), BACKDROP)
))

for width in (480, 800):
    height = round(image.height * width / image.width)
    target = PLATFORM / f"accountable-operations-loop-v3-on-light-{width}.webp"
    on_light.resize((width, height), Image.LANCZOS).save(target, quality=88, method=6)
    print(f"{target.name}  {width}x{height}  {target.stat().st_size / 1024:.1f} KB")
