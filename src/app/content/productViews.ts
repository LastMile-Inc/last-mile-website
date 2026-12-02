/**
 * Product screenshot configuration.
 *
 * Every image is a crop of an original capture, cut on the interface's own
 * panel edges by scripts/prepare-product-screenshots.py. The application
 * header and navigation are left out; the originals are not published.
 *
 * To add a screen:
 *   1. Save the original capture in assets/originals/ and add its crop to
 *      scripts/prepare-product-screenshots.py, then run that script to write
 *      the delivery files to public/images/product-views/.
 *   2. Add an entry to `productViews` below.
 *   3. Add its id to a set in `productViewSets`, or pass it to
 *      <ProductViewFigure> / <ProductViewExplorer>.
 *
 * `published: false` keeps a view out of every page. Its tab is not rendered
 * and its image is never requested.
 *
 * The Transformer T2 incident crops are configured separately in
 * transformerIncident.ts and use the same types and components.
 */

export type ProductViewAudience = "customer" | "internal-team";

export type ProductViewImage = {
  /** Path without width suffix or extension: `${basePath}-${width}.avif|webp`, `${basePath}.jpg`. */
  basePath: string;
  width: number;
  height: number;
  /** Delivered widths, ascending. The last is the crop at its own width. */
  widths: readonly number[];
};

export type ProductView = {
  id: string;
  /** Short selector label. */
  label: string;
  heading?: string;
  description?: string;
  /** Caption beneath the image. Use it for what the image shows about the point being made, not to list its contents. */
  caption?: string;
  /** One sentence on what the image demonstrates. */
  alt: string;
  /** Who the screen is for. Not shown as text; team views are named by their group label on the page. */
  audience: ProductViewAudience;
  published: boolean;
  image: ProductViewImage;
  /** A tighter crop of the same capture, served at 900px and below so its text stays readable. */
  mobileImage?: ProductViewImage;
  /** Widest the image is drawn, in CSS pixels. Set for crops narrower than their column. */
  maxDisplayWidth?: number;
};

const imageRoot = "/images/product-views";

/** A delivered crop: its own width and height, plus the smaller widths written for it. */
function crop(basename: string, width: number, height: number, smallerWidths: readonly number[]): ProductViewImage {
  return { basePath: `${imageRoot}/${basename}`, width, height, widths: [...smallerWidths, width] };
}

const fullWidths = [480, 640, 960, 1280, 1920] as const;

/** A whole working view is the widest a screenshot is drawn: readable, and still within the content grid. */
const tourWidth = 1120;

export const productViews = {
  operationsOverview: {
    id: "operations-overview",
    label: "Operations overview",
    heading: "Know where to focus.",
    description: "See sites, operating conditions and incoming data in a shared view, with site details and contacts close at hand.",
    alt: "Operations overview with the Rotterdam cold store selected on the globe and its site details alongside.",
    audience: "customer",
    // Not shown since 2026-12-01: the Platform hero now carries the operations overview (LC1) and the tour starts at the asset.
    published: false,
    image: crop("operations-overview", 2856, 1673, fullWidths),
    mobileImage: crop("operations-overview-globe", 900, 988, [480, 640]),
    maxDisplayWidth: tourWidth,
  },
  operationsOverviewMap: {
    id: "operations-overview-map",
    label: "Operations overview, map view",
    alt: "Operations overview in map view with one site selected.",
    audience: "customer",
    // Not shown on any page since 2026-12-01, when its Infinit-Control section was removed.
    published: false,
    image: crop("operations-overview-map", 2880, 1800, fullWidths),
  },
  assetDetail: {
    id: "asset-detail",
    label: "Asset Detail",
    heading: "Give every reading its context.",
    description: "Review current readings alongside equipment details, active conditions and replacement history.",
    alt: "Asset detail for Transformer T2 with its condition, current readings and two active conditions.",
    audience: "customer",
    published: true,
    image: crop("asset-detail", 2752, 1612, fullWidths),
    mobileImage: crop("asset-detail-conditions", 740, 408, [480, 640]),
    maxDisplayWidth: tourWidth,
  },
  equipmentTrends: {
    id: "equipment-trends",
    label: "Asset Trend",
    heading: "See what changed over time.",
    description: "Compare equipment readings with warning limits and events to understand when conditions changed.",
    alt: "Trend chart of Transformer T2’s load, top-oil and hot-spot readings over 24 hours against their warning and breach limits.",
    audience: "customer",
    published: true,
    image: crop("equipment-trends", 2752, 1612, fullWidths),
    mobileImage: crop("equipment-trends-chart", 1956, 1208, [480, 640, 960, 1280]),
    maxDisplayWidth: tourWidth,
  },
  signalOverview: {
    id: "signal-overview",
    label: "Signal overview",
    alt: "Signal overview showing DNP3, Modbus TCP and OPC UA streams flowing into Singularity, with source status, record counts and pipeline measurements around them.",
    audience: "customer",
    published: true,
    image: crop("signal-overview", 2400, 1692, fullWidths),
    mobileImage: crop("signal-overview-flow", 1138, 896, [480, 640, 960]),
    // Nearly as tall as it is wide, so it is drawn narrower than the tour views to stay within one screen.
    maxDisplayWidth: 1040,
  },
  trendChart: {
    id: "trend-chart",
    label: "Trend chart",
    alt: "Trend chart for Transformer T2 showing load and top-oil temperature over 24 hours against their warning and breach limits, with the conditions raised in that period.",
    audience: "customer",
    published: true,
    image: crop("trend-chart", 2343, 1586, fullWidths),
    mobileImage: crop("trend-chart-conditions", 530, 548, []),
    maxDisplayWidth: 1040,
  },
  /**
   * Platform hero from 2026-12-02: the operations overview in its flat-map (H.U.D.) presentation.
   * The only copy supplied is 1024x640, so this crop is 838 pixels wide.
   */
  platformHud: {
    id: "platform-hud-overview",
    label: "Operations overview",
    alt: "The Last Mile operations overview: open issues listed beside a map of connected sites, with site telemetry below and Transformer T2 flagged at the Wichita substation.",
    audience: "customer",
    published: true,
    image: crop("platform-hud-overview", 838, 586, [480, 640]),
    maxDisplayWidth: 838,
  },
  /**
   * Home, "Your end-to-end view": the recovery view for the Cooling Loop B example. The only copy
   * supplied is 1024x640, so this crop is 838 pixels wide and is shown small.
   */
  coolingRecovery: {
    id: "cooling-validated-recovery",
    label: "Validated recovery",
    alt: "Ticket Watch for Cooling Loop B after the repair: loop differential pressure back in its approved band, the work marked complete, and all six validation checks passed.",
    audience: "customer",
    published: true,
    image: crop("cooling-validated-recovery", 838, 586, [480, 640]),
    maxDisplayWidth: 838,
  },
  cloudOperationsSiteContext: {
    id: "cloud-operations-site-context",
    label: "Site context",
    alt: "Cloud Operations view of one connected site with its connectivity, named contacts and incoming data.",
    audience: "internal-team",
    published: true,
    image: crop("cloud-operations-site-context", 2856, 1586, fullWidths),
    mobileImage: crop("cloud-operations-site-footprint", 800, 944, [480, 640]),
    maxDisplayWidth: tourWidth,
  },
  cloudOperationsConnectedSites: {
    id: "cloud-operations-connected-sites",
    label: "Connected sites",
    alt: "Cloud Operations view of connected sites with their open issues listed beside the globe.",
    audience: "internal-team",
    published: true,
    image: crop("cloud-operations-connected-sites", 2832, 1560, fullWidths),
    mobileImage: crop("cloud-operations-open-issues", 652, 828, [480]),
    maxDisplayWidth: tourWidth,
  },
} as const satisfies Record<string, ProductView>;

/** Ordered sets for the explorers. The first published view is selected by default. */
export const productViewSets = {
  platformTour: [productViews.assetDetail, productViews.equipmentTrends],
  cloudOperations: [productViews.cloudOperationsSiteContext, productViews.cloudOperationsConnectedSites],
} as const satisfies Record<string, readonly ProductView[]>;
