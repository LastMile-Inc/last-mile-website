/**
 * Transformer T2 incident: crops of the seven supplied product captures (LC1 to LC7).
 *
 * Every image is a rectangle cut from one original capture by
 * scripts/prepare-product-screenshots.py --incident. The full captures are not
 * published. Explanatory text lives here and in the pages as HTML, never in the images.
 *
 * This is an example operating scenario with example data. It is not a customer
 * result, and it does not show a loss of power: T2 kept carrying load throughout.
 */

import type { ProductView, ProductViewImage } from "./productViews";

export type IncidentSource = "LC1" | "LC2" | "LC3" | "LC4" | "LC5" | "LC6" | "LC7";
export type IncidentView = ProductView & { source: IncidentSource };

const imageRoot = "/images/product-views";

function crop(basename: string, width: number, height: number, smallerWidths: readonly number[]): ProductViewImage {
  return { basePath: `${imageRoot}/${basename}`, width, height, widths: [...smallerWidths, width] };
}

export const incidentViews = {
  /** Home: the recommendation on its own. */
  recommendedAction: {
    id: "transformer-recommended-action",
    source: "LC6",
    label: "Recommended action",
    alt: "Last Mile recommended action for Transformer T2: dispatch Crew 2 to restore fan bank B, confidence 91 %. Reasons shown: fan bank B output 0 % since 1:07 PM, load stays near rating while T1 is out, and Crew 2 has fan-motor parts on the truck.",
    audience: "customer",
    published: true,
    image: crop("transformer-recommended-action", 1186, 472, [480, 640, 960]),
    mobileImage: crop("transformer-recommended-action-compact", 980, 386, [480, 640]),
  },

  operationsOverview: {
    id: "transformer-operations-overview",
    source: "LC1",
    label: "Operations overview",
    caption: "With T1 out for maintenance, T2 is carrying nearly its full load. Fan bank B loses output at 1:07 PM. At 2:10 PM, the hot-spot rule flags T2 as critical.",
    alt: "Operations overview with Transformer T2 first in the open issues list: thermal breach, hot-spot 121.6 °C, 115/25 kV Substation, Wichita, ticket INC0012107, opened 2:11 PM. On the globe, the substation is marked Down.",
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
    alt: "Workflow canvas with two asset steps and two rule steps. Transformer T1 is paused, out since 6:00 AM. Transformer T2 is marked Down with load 39.2 MVA, top-oil 97.1 °C and hot-spot 121.8 °C. Its paths lead to Hot-Spot Limit, above 120 °C for 5 minutes, fired 2:10 PM, and Top-Oil Limit, above 95 °C for 10 minutes, fired 2:12 PM.",
    audience: "customer",
    published: true,
    image: crop("transformer-workflow-rules", 803, 586, [480, 640]),
    maxDisplayWidth: 560,
  },

  temperatureTrend: {
    id: "transformer-temperature-trend",
    source: "LC4",
    label: "Ticket and temperature trend",
    caption: "The workflow opens INC0012107 and pages Owen Pike at 2:11 PM. He acknowledges the ticket at 2:17 PM and escalates it for a crew decision at 2:19 PM.",
    alt: "Temperature chart for Transformer T2 over the last three hours, with breach and warning lines. Hot-spot and top-oil climb faster after fan bank B drops to 0 % at 1:07 PM. Markers show the rule firing at 2:10 PM and the escalation at 2:19 PM, with hot-spot above 120 °C and top-oil above 95 °C.",
    audience: "customer",
    published: true,
    image: crop("transformer-temperature-trend", 1520, 620, [480, 640, 960, 1280]),
  },
  selectedTicket: {
    id: "transformer-selected-ticket",
    source: "LC3",
    label: "Ticket Watch",
    caption: "The on-call operator can see the affected transformer, the rule that opened the ticket, and the latest load and temperature readings in one place.",
    alt: "Selected ticket INC0012107, Transformer T2 thermal breach, P1 Critical, new. Asset Transformer T2, 115/25 kV, at the Wichita substation. Rule: hot-spot above 120 °C for 5 minutes. Group Substation Operations. On-call Owen Pike, paged 2:11 PM. Readings at 2:16 PM: load 39.2 MVA, top-oil 97.6 °C, hot-spot 122.3 °C.",
    audience: "customer",
    published: true,
    image: crop("transformer-selected-ticket", 1520, 654, [480, 640, 960, 1280]),
  },

  crewRecommendation: {
    id: "transformer-crew-recommendation",
    source: "LC6",
    label: "Crew recommendation",
    caption: "Infinit-Control recommends Crew 2 with 91% confidence. The crew has the cooling-system skills and fan-motor parts for the job. Crew 2 is assigned at 2:31 PM and arrives at 2:49 PM.",
    alt: "Recommended action: dispatch Crew 2 to restore fan bank B, confidence 91 %, with three reasons. Below it, the Crew 2 card: Substation Maintenance, recommended and available, lead Hank Pell, 3 people, skills ONAF cooling and fan motors, ETA 18 min from Wichita East Yard.",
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
    alt: "Open issues that need a decision. Transformer T2 thermal breach is first: 115/25 kV Substation, P1 Critical, ticket INC0012107, opened 2:11 PM, impact listed as the 18,400 customers served by feeders F1–F4. Four lower-priority issues follow.",
    audience: "customer",
    published: true,
    image: crop("transformer-decision-list", 1882, 620, [480, 640, 960, 1280]),
    mobileImage: crop("transformer-decision-queue", 1342, 620, [480, 640, 960]),
  },

  verifiedRepair: {
    id: "transformer-verified-repair",
    source: "LC7",
    label: "Verified repair",
    alt: "Temperature chart for Transformer T2 from before 1 PM to after 5 PM. Hot-spot and top-oil rise after the fan trip at 1:07 PM; the rule fires at 2:10 PM and the crew is assigned at 2:31 PM. Hot-spot peaks at 127.7 °C, below a dashed projection of 128.5 °C for the unrepaired fault. Both traces fall after fan bank B is restored at 3:14 PM. At 5:16 PM: hot-spot 100.5 °C, top-oil 82.9 °C, fan B 100 %, load 39.6 MVA.",
    audience: "customer",
    published: true,
    image: crop("transformer-verified-repair", 1520, 600, [480, 640, 960, 1280]),
  },
  validationChecks: {
    id: "transformer-validation-checks",
    source: "LC7",
    label: "Validation checks",
    alt: "Validation checks, all passed: fan bank B output 100 % at 3:14 PM, hot-spot under 120 °C at 3:22 PM, top-oil under 95 °C at 3:33 PM, thermal rules cleared at 3:43 PM, and stable 30 minutes under warning at 5:04 PM.",
    audience: "customer",
    published: true,
    image: crop("transformer-validation-checks", 1520, 464, [480, 640, 960, 1280]),
  },

  /** Infinit-Control opening: the decision list cut after the Ticket column so it stays legible beside copy. */
  decisionQueue: {
    id: "transformer-decision-queue",
    source: "LC5",
    label: "Decision list",
    alt: "Open issues that need a decision, in priority order. Transformer T2 thermal breach at the 115/25 kV Substation is first, P1 Critical, ticket INC0012107. Two P2 High and two P3 Medium issues follow.",
    audience: "customer",
    published: true,
    image: crop("transformer-decision-queue", 1342, 620, [480, 640, 960]),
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
