---
content_id: PAGE-HOME-001
status: approved
owner: Website Product Marketing
last_reviewed: 2026-12-01
claim_maturity: [designed, demonstrated, perspective]
depends_on: [GOV-DOCTRINE-001, CLAIMS-REGISTRY-001]
used_by: [/]
---

# Home Page Contract and Copy

## October 2026 founder-directed recovery

On 2026-10-15 the founder rejected the ten-section homepage overhaul and directed a surgical recovery to the September 2026 review design (`cc0c329c`). The homepage keeps the September visual language—light blue, steel, grey, and white editorial layout, approved industrial imagery, the industry examples, and the service relationship—and is reduced to five main sections, each with one purpose. Header, footer, and any verified availability notice sit outside this count. This direction supersedes the September page sequence below; it does not release architecture r1.3 or authorize deployment.

Later on 2026-10-15 the founder accepted the recovered structure and design and supplied plain-language copy for plant managers, supervisors, and operators (copy-only update; layout, links, metadata, and the service commitments are unchanged). Avoid category jargon on the homepage, such as operational intelligence, operating context, orchestration, governed action, authorized automation, and verified operational outcomes.

## 1. Hero — identify the product and its value

**Eyebrow:** PLATFORM FOR INDUSTRIAL OPERATIONS (changed from "SOFTWARE FOR INDUSTRIAL OPERATIONS" on 2026-12-02)

**Heading:** The platform industry has been waiting for. (Changed from "Run your operation as one." on 2026-12-02. Two lines: "The platform industry" in ink, "has been waiting for." beneath it in blue.)

**Layout (2026-12-02):** the portrait card has no pale frame behind it. Beside the copy it is exactly as tall as the copy, from the eyebrow to the bottom of the buttons, and is centred in the space between the headline and the right edge of the page content. On phones it follows the copy at full width.

**Body:** Last Mile brings information from your equipment and business systems into one place. It uses AI to help your team spot problems and decide what to do next. Your team can assign work, automate approved tasks, and check that the equipment is working as expected afterward.

**Primary CTA:** Request a demo — /demo

**Secondary CTA:** Explore the platform — /platform

**Visual:** the approved industrial worker portrait card (`chuck.png` -> `/images/home/home-chuck-hero-{400,600,800,1086}.{avif,webp}` and `/images/home/home-chuck-hero.jpg`, native 1086×1448 portrait at 3:4 aspect ratio, superseding `Picture10(1).jpg`, without a caption strip over the portrait, alt `"Chuck wearing a blue hard hat and safety glasses on a factory floor."`). No screenshot placeholders, simulated dashboards, or process tables in the hero.

## 1a. Your end-to-end view (added 2026-12-02)

Directly under the hero. **Section order from 2026-12-02:** hero, this section, industry relevance (section 3 below), Inside Last Mile (section 2 below), service, final CTA. The section numbers in this contract are kept for reference and no longer give the page order.

**Eyebrow:** OBSERVABILITY TO ALL LEVELS OF YOUR OPERATION

**Heading:** Your end-to-end view as you need to see it

**Visual:** three product views side by side on one shared card, all the same size, each with a centred caption; stacked on screens 900 pixels wide and narrower. Each is the content area of its capture, without the navigation rail and application header.

1. `transformer-operations-dashboard` (LC1, the operations overview) — `Overview of your entire operational status`
2. `transformer-workflow-designer` (LC2, the whole flow designer including its right-hand side) — `...the workflows in action`
3. `cooling-validated-recovery` (the Ticket Watch recovery view for Cooling Loop B) — `...validated recovery when something goes wrong.`

**Full-size view (directed later on 2026-12-02):** selecting an image opens it at its full delivered resolution in a centred modal over a blurred page (`ProductViewGallery`). There is no badge or label on the images; the pointer changes over them. This is an exception, for this section only, to the 2026-12-01 direction that product images have no enlarge control.

**Exception to the ticket-system rule (directed later on 2026-12-02):** the flow designer image is not cut before its right-hand side, so the step that opens a ticket in a named third-party ticket system is visible in the image and legible in the modal. The name stays out of all page text, captions, and alt text. The same image shows the step text `To Infinite Control`. Confirm both before public release.

The third view is from the Cooling Loop B example, not the Transformer T2 example shown in the first two. Both are example operating scenarios, not customer results. Open points: the only copy of the third capture is 1024×640, and it names SAP in a button and three activity entries.

## 2. Inside Last Mile — show one decision

Directed on 2026-12-01: this section shows one decision from the Transformer T2 example instead of the full-width operations overview (`See the whole operation. Know where to look next.`, `Ops.png`, its caption, its `Enlarge screenshot` control, and its two links, all directed on 2026-11-22). The operations overview stays in the `/platform` product explorer. The full incident is told only on `/how-it-works#transformer-incident`.

**Layout:** two columns on desktop, copy on the left and the image on the right at 600 CSS pixels wide, both on the content grid. One column below 1021 pixels, copy first.

**Eyebrow:** INSIDE LAST MILE

**Heading:** See why Crew 2 is the right call.

**Body:** A transformer is overheating while its backup is out for maintenance. Last Mile recommends Crew 2. They’re 18 minutes away, know the cooling equipment, and have fan-motor parts on the truck.

**Link (the only one in this section):** Follow the transformer incident — /how-it-works#transformer-incident

**Visual:** the Recommended Action panel cropped from `website-lc6-control-issue-detail.png` (LC6), delivered as `/images/product-views/transformer-recommended-action-{480,640,960,1186}.{avif,webp}` with a `.jpg` fallback through the shared `ProductViewFigure` component (`incidentViews.recommendedAction` in `src/app/content/transformerIncident.ts`). It keeps the 91 % confidence score, the dispatch recommendation, and the three supporting reasons together, and excludes the navigation, map, crews, and the rest of the dashboard. At 900 pixels and below, a tighter crop of the same panel (`transformer-recommended-action-compact`, below the panel’s title bar) keeps the three reasons legible. No caption, and from 2026-12-01 no enlarge control on any product image. The HTML body gives the reasons and the 18-minute ETA, which the image does not show.

**Disclosure line:** none. Directed on 2026-12-01: the `Example operating data.` line is removed from the whole site.

This is an example operating scenario (`CLM-CTRL-005`). Do not present it as a customer result, do not say an outage was prevented, and do not reuse the 91 % score as anything other than the confidence shown for this crew recommendation.

## 3. Industry relevance

**Eyebrow:** YOUR WORLD. YOUR LAST MILE.

**Heading:** Built for the operations you’re responsible for.

**Introduction:** Keep production moving, keep cooling equipment working, and get the right people involved when something needs attention.

Each tab is labeled “Example use.”

- **Manufacturing — Keep the line moving.** When a machine shows signs of trouble, help production and maintenance see the same information, agree on the next step, and keep each other informed. *Equipment condition · Production uptime · Clear responsibilities*
- **Data centers — Keep cooling problems from escalating.** When temperatures rise or cooling equipment needs attention, help the team see what changed, organize the response, and check that temperatures return to the expected range. *Cooling performance · Temperature checks · Clear responsibilities*
- **Cold storage — Keep stored goods at the right temperature.** When storage temperatures move outside the expected range, help the team investigate, organize the work, and check that cooling has recovered. *Storage temperatures · Cooling equipment · Clear responsibilities*
- **Municipal wastewater — Keep lift-station response coordinated.** Connect station conditions, equipment context, and response work so teams can understand what needs attention and track the result. *Pumping capacity · Wet-well level · Clear responsibilities* (Added 2026-12-02; heading and text match the `/industries` tab.)

**Link:** Explore your industry — /industries

## 4. Service

**Heading:** Good Service Remembers... Great Service Anticipates.

**Introduction (changed 2026-12-02):** We are re-defining what it means to serve enterprise platform customers. You should feel known, supported, and one step ahead. That’s the relationship we’re building into Last Mile from day one.

- People who know you. Named Cloud Operations engineers who get to know your team and operating priorities.
- A direct line, both ways. Built-in chat connects your team with our operations team.
- We make the first call. When our internal Last Mile platform health checks flag an issue, WE REACH OUT DIRECTLY to your designated teams. What software vendor or supplier does that? Last Mile does! (Changed 2026-12-02; founder-supplied wording, including the capitals. The comparison with other vendors is not a registered claim.)

**Link:** Explore our service approach — /our-service

## 5. Final CTA

**Heading:** Bring us the problem you’re tired of chasing.

**Body:** Show us where your team loses time chasing information or getting problems resolved. We’ll show you how Last Mile could help.

**CTA:** Book a demo — /demo

## Removed from the homepage

The loop tabs, the six-stage framework, product-view tabs and screenshot placeholders, the outcome strip, measurement lists, separate governance modules, buying FAQ, long meeting-expectation copy, defensive service disclaimers, and the large private-beta panel. Detailed material remains on /how-it-works, /platform, /our-service, and /private-beta. The footer keeps the private-beta link.

## Evidence and image boundaries

Industry examples and the cooling example are illustrative and contain no customer outcomes or unsupported performance numbers. Customer approval and operating rules stay explicit. Equipment evidence determines the outcome. The AI capability statement in the hero is founder-supplied copy (2026-10-15) and is not yet a separately registered claim in the claims registry.

## Service

Use the founder’s slogan exactly: Good Service Remembers...Great Service Anticipates.

The detailed service model is owned by PAGE-SUPPORTING-REVIEW-001 and CLM-SERVICE-001 through CLM-SERVICE-006. Link to /our-service. Contractual limits belong in detailed service material, not on the homepage.
