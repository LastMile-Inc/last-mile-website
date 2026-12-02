#!/usr/bin/env python3
"""Prepare public delivery files for the supplied Last Mile product captures.

Usage:
    python3 scripts/prepare-product-screenshots.py            # every view
    python3 scripts/prepare-product-screenshots.py PREFIX     # only basenames starting with PREFIX

Every public image is a rectangle of one original capture, cut on the
interface's own panel edges and then resized (never enlarged). No pixels are
redrawn, sharpened, or recoloured. The originals stay in assets/originals/ and
are never published: they carry the application header and navigation, and the
December incident captures name a third-party ticket system outside the
cropped panels.

A view may have a second, tighter crop for phones. It is a separate entry here
and is referenced as `mobileImage` in the content configuration.

Only entries marked published are written to public/. An unpublished entry is
skipped and any earlier delivery files for it are removed, so its file is never
reachable from the website.

Requires Pillow 11.3+ (built-in AVIF and WebP support).
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ORIGINALS = ROOT / "assets" / "originals"
OUTPUT_DIR = ROOT / "public" / "images" / "product-views"

# Smaller widths written for each crop, followed by the crop at its own width.
WIDTHS = (480, 640, 960, 1280, 1920)
FALLBACK_WIDTH = 1440

NOV = "2026-11-product-screenshots"
DEC = "2026-12-transformer-incident"
DEC_VIEWS = "2026-12-product-screenshots"

LC1 = "website-lc1-operations-overview.png"
LC2 = "website-lc2-infinite-flow.png"
LC3 = "website-lc3-ticket-watch-list.png"
LC4 = "website-lc4-ticket-detail.png"
LC5 = "website-lc5-control-summary.png"
LC6 = "website-lc6-control-issue-detail.png"
LC7 = "website-lc7-validated-fix.png"

# box is (left, top, right, bottom) in pixels of the 2880x1800 capture.
VIEWS = [
    # Platform tour. The three desktop crops are the content area below the application
    # header and share one proportion, so the tour's image area does not change between tabs.
    # Ops.png left the tour on 2026-12-01 (the Platform hero now shows LC1); set published to True
    # here and in productViews.ts to restore it and its phone crop.
    {"dir": NOV, "source": "Ops.png", "basename": "operations-overview", "box": (24, 106, 2880, 1779), "published": False},
    {"dir": NOV, "source": "Asset_detail.png", "basename": "asset-detail", "box": (64, 148, 2816, 1760)},
    {"dir": NOV, "source": "Asset_Trend.png", "basename": "equipment-trends", "box": (64, 148, 2816, 1760)},
    # Platform tour, phones: the selected site on the globe; the Active Conditions panel; the chart panel.
    {"dir": NOV, "source": "Ops.png", "basename": "operations-overview-globe", "box": (590, 132, 1490, 1120), "published": False},
    {"dir": NOV, "source": "Asset_detail.png", "basename": "asset-detail-conditions", "box": (1118, 804, 1858, 1212)},
    {"dir": NOV, "source": "Asset_Trend.png", "basename": "equipment-trends-chart", "box": (64, 552, 2020, 1760)},
    # Not shown on any page since 2026-12-01; set published to True here and in productViews.ts to restore it.
    {"dir": NOV, "source": "hud.png", "basename": "operations-overview-map", "box": (0, 0, 2880, 1800), "published": False},

    # Last Mile Cloud Operations team views (/our-service): the content area below the application
    # header and above the administrative shortcut and shell bar.
    {"dir": NOV, "source": "cloud_OPS_hud.png", "basename": "cloud-operations-site-context", "box": (24, 106, 2880, 1692)},
    {"dir": NOV, "source": "cloud_OPS_global.png", "basename": "cloud-operations-connected-sites", "box": (24, 132, 2856, 1692)},
    # Cloud Operations, phones: the Site Footprint panel through its contacts; the top of the Open Issues list.
    {"dir": NOV, "source": "cloud_OPS_hud.png", "basename": "cloud-operations-site-footprint", "box": (2080, 106, 2880, 1050)},
    {"dir": NOV, "source": "cloud_OPS_global.png", "basename": "cloud-operations-open-issues", "box": (24, 132, 676, 960)},

    # Infinit-Signal page: the Signal Overview content area beside the navigation rail and below the
    # application header; for phones, the Signal Overview panel with the streams flowing into Singularity.
    {"dir": DEC_VIEWS, "source": "signal-overview.png", "basename": "signal-overview", "box": (480, 108, 2880, 1800)},
    {"dir": DEC_VIEWS, "source": "signal-overview.png", "basename": "signal-overview-flow", "box": (1080, 108, 2218, 1004)},

    # Singularity page: the Trend Chart panels beside the navigation rail and below the breadcrumb;
    # for phones, the Conditions In Range panel.
    # The source carries a small MOCKUP label over its bottom-right corner (rows 1767-1785). The crop
    # stops at row 1766, just above it, so the bottom border of the two lowest panels is not shown.
    {"dir": DEC_VIEWS, "source": "trend-chart.png", "basename": "trend-chart", "box": (505, 180, 2848, 1766)},
    {"dir": DEC_VIEWS, "source": "trend-chart.png", "basename": "trend-chart-conditions", "box": (2318, 492, 2848, 1040)},

    # Home, "Your end-to-end view": the Ticket Watch recovery view for Cooling Loop B, content area
    # beside the navigation rail and below the application header. The only copy supplied is
    # 1024x640, so this box is in pixels of that file, not of a 2880x1800 capture.
    {"dir": DEC_VIEWS, "source": "cooling-loop-b-validated-recovery.jpg", "basename": "cooling-validated-recovery", "box": (178, 46, 1016, 632)},

    # Platform hero from 2026-12-02: the operations overview in its H.U.D. (flat map) presentation,
    # content area beside the navigation rail and below the application header. As above, the only
    # copy supplied is 1024x640 and the box is in pixels of that file.
    {"dir": DEC_VIEWS, "source": "operations-overview-hud.jpg", "basename": "platform-hud-overview", "box": (178, 46, 1016, 632)},

    # Transformer T2 incident (LC1 to LC7).
    # LC1: top of the Open Issues list beside the Global Overview panel; the issue alone for phones.
    {"dir": DEC, "source": LC1, "basename": "transformer-operations-overview", "box": (502, 130, 2856, 1010)},
    {"dir": DEC, "source": LC1, "basename": "transformer-open-issue", "box": (502, 130, 1102, 438)},
    # LC1 for the Platform hero: the whole content area beside the navigation rail and below the
    # application header; for phones, the middle of the Global Overview panel with the T2 callout.
    {"dir": DEC, "source": LC1, "basename": "transformer-operations-dashboard", "box": (502, 130, 2856, 1776)},
    {"dir": DEC, "source": LC1, "basename": "transformer-operations-globe", "box": (1480, 130, 2480, 1010)},
    # LC2: Transformer T1 and T2 asset nodes with the hot-spot and top-oil rule nodes.
    {"dir": DEC, "source": LC2, "basename": "transformer-workflow-rules", "box": (985, 212, 1788, 798)},
    # LC2 for the Infinit-Flow page: the designer canvas from its inputs through its rules. It stops
    # before the Act And Tell column and above the execution trace, which name a third-party ticket system.
    {"dir": DEC, "source": LC2, "basename": "transformer-workflow-canvas", "box": (502, 204, 1786, 1322)},
    # LC2 for the Home "Your end-to-end view" section, directed 2026-12-02: the whole content area
    # beside the navigation rail and below the application header, the same box as the LC1 and LC5
    # dashboards. Unlike every other LC2 crop it keeps the Act And Tell column, the step properties
    # and the execution trace, which name a third-party ticket system.
    {"dir": DEC, "source": LC2, "basename": "transformer-flow-designer", "box": (502, 130, 2856, 1776)},
    # LC3: Selected Ticket panel.
    {"dir": DEC, "source": LC3, "basename": "transformer-selected-ticket", "box": (502, 1122, 2022, 1776)},
    # LC4: Temperatures, Last 3 Hours panel.
    {"dir": DEC, "source": LC4, "basename": "transformer-temperature-trend", "box": (502, 514, 2022, 1134)},
    # LC5: Open Issues, Decision Needed panel, cut on a column rule: through Impact, through Ticket,
    # and through Priority for phones.
    {"dir": DEC, "source": LC5, "basename": "transformer-decision-list", "box": (502, 314, 2384, 934)},
    {"dir": DEC, "source": LC5, "basename": "transformer-decision-queue", "box": (502, 314, 1844, 934)},
    {"dir": DEC, "source": LC5, "basename": "transformer-decision-priority", "box": (502, 314, 1586, 934)},
    # LC5 for the Infinit-Control hero: the whole content area beside the navigation rail and below
    # the application header.
    {"dir": DEC, "source": LC5, "basename": "transformer-control-overview", "box": (502, 130, 2856, 1776)},
    # LC6: Recommended Action panel; the same panel below its title bar for phones;
    # the panel with the first crew card.
    {"dir": DEC, "source": LC6, "basename": "transformer-recommended-action", "box": (1670, 234, 2856, 706)},
    {"dir": DEC, "source": LC6, "basename": "transformer-recommended-action-compact", "box": (1670, 320, 2650, 706)},
    {"dir": DEC, "source": LC6, "basename": "transformer-crew-recommendation", "box": (1670, 234, 2856, 1124)},
    # LC7: Temperatures panel and Validation Checks panel.
    {"dir": DEC, "source": LC7, "basename": "transformer-verified-repair", "box": (502, 398, 2022, 998)},
    {"dir": DEC, "source": LC7, "basename": "transformer-validation-checks", "box": (502, 1312, 2022, 1776)},
]


def delivered(basename: str) -> list[Path]:
    """Existing public files for exactly this basename (not for longer names that start with it)."""
    pattern = re.compile(rf"^{re.escape(basename)}(-\d+\.(avif|webp)|\.jpg)$")
    return sorted(path for path in OUTPUT_DIR.iterdir() if pattern.match(path.name))


def prepare(entry: dict) -> None:
    basename = entry["basename"]
    for path in delivered(basename):
        path.unlink()
    if not entry.get("published", True):
        print(f"skip   {entry['source']} -> {basename} (unpublished)")
        return

    with Image.open(ORIGINALS / entry["dir"] / entry["source"]) as source:
        image = source.convert("RGB").crop(entry["box"])

    widths = [width for width in WIDTHS if width <= image.width * 0.9] + [image.width]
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


def main() -> None:
    prefix = sys.argv[1] if len(sys.argv) > 1 else ""
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for entry in VIEWS:
        if entry["basename"].startswith(prefix):
            prepare(entry)


if __name__ == "__main__":
    main()
