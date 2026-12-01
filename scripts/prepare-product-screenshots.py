#!/usr/bin/env python3
"""Prepare public delivery files for the supplied Last Mile product screenshots.

Usage:
    python3 scripts/prepare-product-screenshots.py [SOURCE_DIR]
    python3 scripts/prepare-product-screenshots.py --incident

SOURCE_DIR defaults to assets/originals/2026-11-product-screenshots/. Each
source is only resized (never upscaled) and, for the two Cloud Operations team
views, cropped from the bottom to remove the administrative shortcut and shell
bar. No pixels are redrawn, sharpened, or recoloured.

--incident writes only the Transformer T2 incident crops from
assets/originals/2026-12-transformer-incident/. Each crop is a rectangle of one
original capture, cut on the interface's own panel edges, then resized. The
full captures are not published: outside these rectangles they name a
third-party ticket system and spell the product names differently from the
public website.

Only entries marked published are written to public/. An unpublished entry is
skipped and any earlier delivery files for it are removed, so its file is never
reachable from the website.

Requires Pillow 11.3+ (built-in AVIF and WebP support).
"""

from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_SOURCE_DIR = ROOT / "assets" / "originals" / "2026-11-product-screenshots"
OUTPUT_DIR = ROOT / "public" / "images" / "product-views"

WIDTHS = (640, 960, 1280, 1920, 2880)
FALLBACK_WIDTH = 1440

# crop_bottom is expressed as a fraction of the source height so a recapture at
# another resolution with the same layout is cropped at the same place.
# 1692 / 1800 is the first row below the main panels and above the shell bar.
CLOUD_OPERATIONS_KEEP_HEIGHT = 1692 / 1800

SCREENSHOTS = [
    {"source": "Ops.png", "basename": "operations-overview", "published": True},
    # Not shown on any page since 2026-12-01; set to True here and in productViews.ts to restore it.
    {"source": "hud.png", "basename": "operations-overview-map", "published": False},
    {"source": "Asset_detail.png", "basename": "asset-detail", "published": True},
    {"source": "Asset_Trend.png", "basename": "equipment-trends", "published": True},
    {
        "source": "cloud_OPS_hud.png",
        "basename": "cloud-operations-site-context",
        "published": True,
        "keep_height": CLOUD_OPERATIONS_KEEP_HEIGHT,
    },
    {
        "source": "cloud_OPS_global.png",
        "basename": "cloud-operations-connected-sites",
        "published": True,
        "keep_height": CLOUD_OPERATIONS_KEEP_HEIGHT,
    },
]


INCIDENT_SOURCE_DIR = ROOT / "assets" / "originals" / "2026-12-transformer-incident"
INCIDENT_WIDTHS = (480, 640, 960, 1280, 1920)

LC1 = "website-lc1-operations-overview.png"
LC2 = "website-lc2-infinite-flow.png"
LC3 = "website-lc3-ticket-watch-list.png"
LC4 = "website-lc4-ticket-detail.png"
LC5 = "website-lc5-control-summary.png"
LC6 = "website-lc6-control-issue-detail.png"
LC7 = "website-lc7-validated-fix.png"

# box is (left, top, right, bottom) in pixels of the 2880x1800 capture.
INCIDENT_CROPS = [
    # LC1: top of the Open Issues list beside the Global Overview panel; the issue alone for phones.
    {"source": LC1, "basename": "transformer-operations-overview", "box": (502, 130, 2856, 1010)},
    {"source": LC1, "basename": "transformer-open-issue", "box": (502, 130, 1102, 438)},
    # LC2: Transformer T1 and T2 asset nodes with the hot-spot and top-oil rule nodes.
    {"source": LC2, "basename": "transformer-workflow-rules", "box": (985, 212, 1788, 798)},
    # LC3: Selected Ticket panel.
    {"source": LC3, "basename": "transformer-selected-ticket", "box": (502, 1122, 2022, 1776)},
    # LC4: Temperatures, Last 3 Hours panel.
    {"source": LC4, "basename": "transformer-temperature-trend", "box": (502, 514, 2022, 1134)},
    # LC5: Open Issues, Decision Needed panel, cut on a column rule: through Impact, and through Ticket.
    {"source": LC5, "basename": "transformer-decision-list", "box": (502, 314, 2384, 934)},
    {"source": LC5, "basename": "transformer-decision-queue", "box": (502, 314, 1844, 934)},
    # LC6: Recommended Action panel; the same panel below its title bar for phones;
    # the panel with the first crew card.
    {"source": LC6, "basename": "transformer-recommended-action", "box": (1670, 234, 2856, 706)},
    {"source": LC6, "basename": "transformer-recommended-action-compact", "box": (1670, 320, 2650, 706)},
    {"source": LC6, "basename": "transformer-crew-recommendation", "box": (1670, 234, 2856, 1124)},
    # LC7: Temperatures panel and Validation Checks panel.
    {"source": LC7, "basename": "transformer-verified-repair", "box": (502, 398, 2022, 998)},
    {"source": LC7, "basename": "transformer-validation-checks", "box": (502, 1312, 2022, 1776)},
]


def prepare_crop(entry: dict) -> None:
    basename = entry["basename"]
    with Image.open(INCIDENT_SOURCE_DIR / entry["source"]) as source:
        image = source.convert("RGB").crop(entry["box"])

    # Smaller widths, then the crop at its own size. Nothing is enlarged.
    widths = [width for width in INCIDENT_WIDTHS if width <= image.width * 0.9] + [image.width]
    print(f"source {entry['source']} {entry['box']} -> {basename} ({image.width}x{image.height}) widths {widths}")
    for width in widths:
        height = round(image.height * width / image.width)
        resized = image if width == image.width else image.resize((width, height), Image.LANCZOS)
        resized.save(OUTPUT_DIR / f"{basename}-{width}.avif", quality=72, subsampling="4:4:4", speed=3)
        resized.save(OUTPUT_DIR / f"{basename}-{width}.webp", quality=88, method=6, use_sharp_yuv=True)

    fallback_width = min(FALLBACK_WIDTH, image.width)
    fallback_height = round(image.height * fallback_width / image.width)
    fallback = image if fallback_width == image.width else image.resize((fallback_width, fallback_height), Image.LANCZOS)
    fallback.save(OUTPUT_DIR / f"{basename}.jpg", quality=88, subsampling=0, optimize=True, progressive=True)


def prepare(entry: dict, source_dir: Path) -> None:
    basename = entry["basename"]
    if not entry["published"]:
        stale = sorted(OUTPUT_DIR.glob(f"{basename}-*")) + sorted(OUTPUT_DIR.glob(f"{basename}.jpg"))
        for path in stale:
            path.unlink()
        print(f"skip   {entry['source']} (unpublished)")
        return

    image = Image.open(source_dir / entry["source"]).convert("RGB")
    if "keep_height" in entry:
        image = image.crop((0, 0, image.width, round(image.height * entry["keep_height"])))

    print(f"source {entry['source']} -> {basename} ({image.width}x{image.height})")
    for width in WIDTHS:
        if width > image.width:
            continue
        height = round(image.height * width / image.width)
        resized = image if width == image.width else image.resize((width, height), Image.LANCZOS)
        resized.save(OUTPUT_DIR / f"{basename}-{width}.avif", quality=72, subsampling="4:4:4", speed=3)
        resized.save(OUTPUT_DIR / f"{basename}-{width}.webp", quality=88, method=6, use_sharp_yuv=True)

    fallback_width = min(FALLBACK_WIDTH, image.width)
    fallback = image.resize((fallback_width, round(image.height * fallback_width / image.width)), Image.LANCZOS)
    fallback.save(OUTPUT_DIR / f"{basename}.jpg", quality=88, subsampling=0, optimize=True, progressive=True)


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    if "--incident" in sys.argv[1:]:
        for entry in INCIDENT_CROPS:
            prepare_crop(entry)
        return

    source_dir = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else DEFAULT_SOURCE_DIR
    for entry in SCREENSHOTS:
        prepare(entry, source_dir)
    for path in sorted(OUTPUT_DIR.iterdir()):
        with Image.open(path) as image:
            print(f"{path.relative_to(ROOT)}  {image.width}x{image.height}  {path.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
