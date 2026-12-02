/**
 * Transformer T2 incident: crops of the seven supplied product captures (LC1 to LC7).
 *
 * Every image is a rectangle cut from one original capture by
 * scripts/prepare-product-screenshots.py. The full captures are not published.
 * Explanatory text lives here and in the pages as HTML, never in the images.
 * Alt text says what each image demonstrates; the figures and times a reader
 * needs are in the captions and page copy.
 *
 * This is an example operating scenario with example data. It is not a customer
 * result, and it does not show a loss of power: T2 kept carrying load throughout.
 */

// Type-only import: this file is also loaded directly by the Node test runner.
import type { ProductView, ProductViewImage } from "./productViews";

export type IncidentSource = "LC1" | "LC2" | "LC3" | "LC4" | "LC5" | "LC6" | "LC7";
export type IncidentView = ProductView & { source: IncidentSource };

/** A delivered crop: its own width and height, plus the smaller widths written for it. */
function crop(basename: string, width: number, height: number, smallerWidths: readonly number[]): ProductViewImage {
  return { basePath: `/images/product-views/${basename}`, width, height, widths: [...smallerWidths, width] };
}

export const incidentViews = {
  /** Home: the recommendation on its own. */
  recommendedAction: {
    id: "transformer-recommended-action",
    source: "LC6",
    label: "Recommended action",
    alt: "Last Mile recommends dispatching Crew 2 to restore fan bank B, with 91% confidence and three supporting reasons.",
    audience: "customer",
    published: true,
    image: crop("transformer-recommended-action", 1186, 472, [480, 640, 960]),
    mobileImage: crop("transformer-recommended-action-compact", 980, 386, [480, 640]),
  },

  /** Platform hero: the whole operations overview, without the navigation rail and application header. */
  platformOverview: {
    id: "transformer-operations-dashboard",
    source: "LC1",
    label: "Operations overview",
    alt: "The Last Mile operations overview: open issues listed beside a globe of sites, with site telemetry below and Transformer T2 flagged at the Wichita substation.",
    audience: "customer",
    published: true,
    image: crop("transformer-operations-dashboard", 2354, 1646, [480, 640, 960, 1280, 1920]),
    mobileImage: crop("transformer-operations-globe", 1000, 880, [480, 640]),
  },

  operationsOverview: {
    id: "transformer-operations-overview",
    source: "LC1",
    label: "Operations overview",
    caption: "With T1 out for maintenance, T2 is carrying nearly its full load. Fan bank B loses output at 1:07 PM. At 2:10 PM, the hot-spot rule flags T2 as critical.",
    alt: "Transformer T2’s thermal breach is the first open issue in the operations overview, opened at 2:11 PM for the Wichita substation.",
    audience: "customer",
    published: true,
    image: crop("transformer-operations-overview", 2354, 880, [480, 640, 960, 1280, 1920]),
    mobileImage: crop("transformer-open-issue", 600, 308, [480]),
  },
  workflowRules: {
    id: "transformer-workflow-rules",
    source: "LC2",
    label: "Power distribution workflow",
    caption: "The power distribution workflow shows T1 paused, T2 under load, and both temperature rules firing. The hot-spot rule triggers first at 2:10 PM. The top-oil rule follows at 2:12 PM.",
    alt: "In the power distribution workflow, Transformer T2’s readings trigger the hot-spot rule and then the top-oil rule while Transformer T1 is paused.",
    audience: "customer",
    published: true,
    image: crop("transformer-workflow-rules", 803, 586, [480, 640]),
    maxDisplayWidth: 560,
  },

  /**
   * Infinit-Flow page: the designer canvas from its inputs through its rules. It stops before the
   * Act And Tell column, which names a third-party ticket system. On phones, the asset and rule steps alone.
   */
  workflowCanvas: {
    id: "transformer-workflow-canvas",
    source: "LC2",
    label: "Power distribution workflow",
    alt: "The power distribution workflow in the flow designer: two live inputs feed four asset steps, and Transformer T2’s readings trigger the hot-spot and top-oil rules.",
    audience: "customer",
    published: true,
    image: crop("transformer-workflow-canvas", 1284, 1118, [480, 640, 960]),
    mobileImage: crop("transformer-workflow-rules", 803, 586, [480, 640]),
    maxDisplayWidth: 760,
  },

  /**
   * Home, "Your end-to-end view" (directed 2026-12-02): the whole flow designer, without the navigation
   * rail and application header. This is the one crop that keeps the designer's right-hand column, step
   * properties and execution trace, where a third-party ticket system is named inside the image.
   */
  workflowDesigner: {
    id: "transformer-workflow-designer",
    source: "LC2",
    label: "Flow designer",
    alt: "The flow designer for the power distribution workflow: inputs, assets and rules lead to the actions taken, with the selected step’s properties and the execution trace alongside.",
    audience: "customer",
    published: true,
    image: crop("transformer-workflow-designer", 2354, 1646, [480, 640, 960, 1280, 1920]),
  },

  temperatureTrend: {
    id: "transformer-temperature-trend",
    source: "LC4",
    label: "Ticket and temperature trend",
    caption: "The workflow opens INC0012107 and pages Owen Pike at 2:11 PM. He acknowledges the ticket at 2:17 PM and escalates it for a crew decision at 2:19 PM.",
    alt: "T2’s hot-spot and top-oil temperatures climb after fan bank B stops and cross their limits before the ticket is escalated.",
    audience: "customer",
    published: true,
    image: crop("transformer-temperature-trend", 1520, 620, [480, 640, 960, 1280]),
  },
  selectedTicket: {
    id: "transformer-selected-ticket",
    source: "LC3",
    label: "Ticket Watch",
    caption: "The on-call operator can see the affected transformer, the rule that opened the ticket, and the latest load and temperature readings in one place.",
    alt: "Ticket INC0012107 shows the affected transformer, the hot-spot rule that opened it, the on-call operator, and the latest load and temperature readings.",
    audience: "customer",
    published: true,
    image: crop("transformer-selected-ticket", 1520, 654, [480, 640, 960, 1280]),
  },

  crewRecommendation: {
    id: "transformer-crew-recommendation",
    source: "LC6",
    label: "Crew recommendation",
    caption: "Infinit-Control recommends Crew 2 with 91% confidence. The crew has the cooling-system skills and fan-motor parts for the job. Crew 2 is assigned at 2:31 PM and arrives at 2:49 PM.",
    alt: "Crew 2 is recommended with 91% confidence; its card lists cooling and fan-motor skills and an 18-minute ETA.",
    audience: "customer",
    published: true,
    image: crop("transformer-crew-recommendation", 1186, 890, [480, 640, 960]),
    maxDisplayWidth: 620,
  },
  decisionList: {
    id: "transformer-decision-list",
    source: "LC5",
    label: "Leadership decision list",
    caption: "Leadership sees the T2 thermal breach at the top of the decision list. The same ticket connects the priority, potential impact, and recommended response.",
    alt: "The T2 thermal breach is first in the decision list, marked P1 Critical, with ticket INC0012107 and the 18,400 customers served by feeders F1–F4 as its potential impact.",
    audience: "customer",
    published: true,
    image: crop("transformer-decision-list", 1882, 620, [480, 640, 960, 1280]),
    mobileImage: crop("transformer-decision-queue", 1342, 620, [480, 640, 960]),
  },

  verifiedRepair: {
    id: "transformer-verified-repair",
    source: "LC7",
    label: "Verified repair",
    alt: "After fan bank B returns to full output, T2’s hot-spot and top-oil temperatures fall below their warning levels.",
    audience: "customer",
    published: true,
    image: crop("transformer-verified-repair", 1520, 600, [480, 640, 960, 1280]),
  },
  validationChecks: {
    id: "transformer-validation-checks",
    source: "LC7",
    label: "Validation checks",
    alt: "All five validation checks passed, from fan bank B output to 30 minutes of stable temperatures.",
    audience: "customer",
    published: true,
    image: crop("transformer-validation-checks", 1520, 464, [480, 640, 960, 1280]),
    maxDisplayWidth: 620,
  },

  /**
   * Infinit-Control hero: the whole Control Overview, without the navigation rail and application header.
   * On phones, the decision list alone, cut after the Priority column so it stays readable.
   */
  controlOverview: {
    id: "transformer-control-overview",
    source: "LC5",
    label: "Control overview",
    alt: "The Control Overview: open issues that need a decision with the T2 thermal breach first, the recommended action for it, and the crews available to respond.",
    audience: "customer",
    published: true,
    image: crop("transformer-control-overview", 2354, 1646, [480, 640, 960, 1280, 1920]),
    mobileImage: crop("transformer-decision-priority", 1084, 620, [480, 640, 960]),
    // A whole dashboard beside the opening copy: large enough to recognise, not so large it dominates.
    maxDisplayWidth: 640,
  },
} as const satisfies Record<string, IncidentView>;

/** The walkthrough on /how-it-works. Chapters one to three offer two views; the first is shown by default. */
export const incidentChapters = [
  {
    id: "spot",
    title: "Spot the thermal breach",
    views: [incidentViews.operationsOverview, incidentViews.workflowRules],
  },
  {
    id: "owner",
    title: "Connect the warning to an owner",
    views: [incidentViews.temperatureTrend, incidentViews.selectedTicket],
  },
  {
    id: "crew",
    title: "Choose the crew and explain why",
    views: [incidentViews.crewRecommendation, incidentViews.decisionList],
  },
] as const satisfies readonly { id: string; title: string; views: readonly IncidentView[] }[];

export const incidentWalkthroughPath = "/how-it-works#transformer-incident";
