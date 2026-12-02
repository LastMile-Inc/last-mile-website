---
content_id: PAGE-SUPPORTING-REVIEW-001
status: approved
owner: Website Product Marketing
last_reviewed: 2026-12-01
claim_maturity: [designed, demonstrated, perspective]
depends_on: [GOV-DOCTRINE-001, CLAIMS-REGISTRY-001, PAGE-HOME-001]
used_by: [/how-it-works, /industries, /why-last-mile, /our-service, /about, /demo, /private-beta]
---

# Supporting pages — October 2026 review

The founder approved continuing the homepage direction into supporting pages and integrating a proactive, personal service model. Each page has a different buyer purpose; keep the narrative in plain English.

## Page purposes and primary headings

- /how-it-works: A warning should start a response. Include the interactive labeled Accountable Operations ring (`accountable-operations-loop-v3.png`, heading `Accountable Operations`, supporting copy `Keep evidence, decisions, coordinated work, and verification connected throughout the response.`, six live clockwise labels `1. Evidence`, `2. Understand`, `3. Decide`, `4. Coordinate`, `5. Act`, `6. Verify`, center text `ACCOUNTABLE OPERATIONS` / `From first warning to verified result`, one selectable stage explanation area, and milestone note `Completed work is one milestone. Operating evidence determines whether recovery is established or further response is needed.`). From 2026-12-01 the featured walkthrough at the same position is the Transformer T2 incident, specified in `## /how-it-works transformer incident walkthrough` below; it replaces the illustrative cooling-pump walkthrough (`Use Case: Follow this cooling issue.`). The Data Center Cooling Redundancy page and its incoming links are unchanged, and one `Explore cooling reference` link to it remains at the end of the walkthrough. Retain the full canonical names Infinit-Signal, Singularity, Infinit-Flow, and Infinit-Control in the product family.
- /industries: Your operation is specific. Your response should be, too. Offer manufacturing, data-center facilities, and cold-storage scenarios as illustrative starting points, not deployment references.
- /why-last-mile: The platform industry has been waiting for. (From 2026-12-02 the heading is set exactly like the Home hero: `The platform industry` in ink, `has been waiting for.` beneath it in blue, at the same size.) Include a “Why Now?” section (`Industry is moving fast. Give your team the capacity to keep pace.`) immediately below the “Why Last Mile” hero introduction and before the Accountable Operations outcome statement (`Keep the response connected until the result is clear.`), with two supporting points (`Your team already has a day job.` and `More data should mean clearer decisions.`) and the closing line (`Put your existing systems, and your team’s expertise, to work together.`). Explain verified outcomes, clear ownership, customer authority, and the personal service relationship.
- /our-service: Good Service Remembers...Great Service Anticipates. Explain named operations engineers, platform health reporting, proactive contact, two-way chat, and regular conversations. The ambition is to earn the highest service ratings; no achieved rating or competitor exclusivity claim. From 2026-11-22 the section formerly titled `The conversation is part of the product.` is `THE PEOPLE BEHIND YOUR PLATFORM` / `A clearer view for the people supporting you.` with the body `Our Cloud Operations team can review site connectivity, incoming data and operational issues in one place. Site details and named contacts help the team investigate and keep the conversation connected to your operation.` It replaces the operations-channel card with two selectable Last Mile Cloud Operations team views (`productViewSets.cloudOperations`): `Site context` (`cloud_OPS_hud.png`, default, caption `Site connectivity, incoming data, named contacts and recent interactions in one working view.`) and `Connected sites` (`cloud_OPS_global.png`, caption `A shared view of connected sites, open issues and platform telemetry.`). Both carry the audience line `Last Mile Cloud Operations team view · Example operating data.` and are internal team views, not screens available to every customer role. The public files are cropped above the administrative shortcut and shell bar, and the enlarged viewer uses the same cropped files. No guaranteed response time, all-hours coverage, unrestricted access to customer systems, or automatic equipment control is claimed (`CLM-SERVICE-007`).
- /about: Our name is our responsibility. Explain the company’s purpose and three principles: stay close to the work, carry responsibility, anticipate the need.
- /demo: Bring the problem. Let’s follow the response. Explain a focused product walkthrough and collect an inquiry, not a booked appointment. Top-align the left introduction with the top of the right-hand form content area on desktop.
- /private-beta: The future of industry needs your point of view. Invite a fit conversation and agree scope, timing, responsibilities, contacts, evaluation criteria, and commercial terms individually.

## /how-it-works transformer incident walkthrough

Directed on 2026-12-01 (`CLM-CTRL-005`, release gate `LM-WEB-INCIDENT-001`). Seven supplied product captures (LC1 to LC7) tell one example incident: Transformer T2 at a Wichita substation loses a cooling fan bank while Transformer T1 is out for planned maintenance. Image, crop, alt text, and caption configuration is in `src/app/content/transformerIncident.ts`; assets are registered in `content-source/image-inventory.json`.

**Anchor:** `#transformer-incident` (stable; linked from `/`, `/infinit-control`, and the page’s own `Follow one issue` link). The earlier `#follow-the-response` name still resolves to the same place.

**Eyebrow:** INSIDE THE PLATFORM

**Heading:** Follow a transformer incident from warning to verified repair.

**Introduction:** Transformer T1 is out for planned maintenance. T2 is carrying nearly its full rated load when one of its cooling fan banks fails. Follow the readings, the crew decision, and the checks that let the operator close the ticket.

**Source line:** none. `Product screens shown with example operating data.` was removed on 2026-12-01 with every other example-data line on the site.

Four chapters in ordinary vertical reading order. Chapters 1 to 3 show one image at a time with two labeled selectors (the shared accessible tab pattern in `ProductViewExplorer`); selecting one changes the image, caption, and alt text together. No carousel and no stack of full dashboards.

**Chapter 1 — Spot the thermal breach**
- Default, `Operations overview` (LC1; the top of the Open Issues list with the Global Overview panel; on phones the Transformer T2 issue alone): With T1 out for maintenance, T2 is carrying nearly its full load. Fan bank B loses output at 1:07 PM. At 2:10 PM, the hot-spot rule flags T2 as critical.
- Second, `Power distribution workflow` (LC2; the T1 and T2 asset steps with the hot-spot and top-oil rule steps): The power distribution workflow shows T1 paused, T2 under load, and both temperature rules firing. The hot-spot rule triggers first at 2:10 PM. The top-oil rule follows at 2:12 PM.

**Chapter 2 — Connect the warning to an owner**
- Default, `Ticket and temperature trend` (LC4; the Temperatures, Last 3 Hours panel): The workflow opens INC0012107 and pages Owen Pike at 2:11 PM. He acknowledges the ticket at 2:17 PM and escalates it for a crew decision at 2:19 PM.
- Second, `Ticket Watch` (LC3; the Selected Ticket panel): The on-call operator can see the affected transformer, the rule that opened the ticket, and the latest load and temperature readings in one place.

**Chapter 3 — Choose the crew and explain why**
- Default, `Crew recommendation` (LC6; the Recommended Action panel with the Crew 2 card): Infinit-Control recommends Crew 2 with 91% confidence. The crew has the cooling-system skills and fan-motor parts for the job. Crew 2 is assigned at 2:31 PM and arrives at 2:49 PM.
- Second, `Leadership decision list` (LC5; the Open Issues, Decision Needed panel through the Impact column; through the Ticket column on phones): Leadership sees the T2 thermal breach at the top of the decision list. The same ticket connects the priority, potential impact, and recommended response.

**Chapter 4 — Verify the repair before closing the ticket** (the one panel in the section; always visible, no selector)
- Principal image: the LC7 Temperatures panel across the full width of the chapter. It is the one wide image on the page, because both curves have to be followed across time. The copy and the outcome record sit directly beneath it. The LC7 Validation Checks panel sits lower, beside the ticket and equipment status, at up to 560 pixels wide; it is left out at 640 pixels and below, where its table is too wide to read and the outcome record states the same checks. On a phone the chapter’s panel is dropped so the chart gets the full content row.
- Copy: Crew 2 replaced the failed run contactor on fan motor 2B. Fan bank B returned to full output at 3:14 PM. T2’s hot-spot peaked at 127.7 °C. The earlier projection if the fault continued was 128.5 °C. After the repair, both temperatures fell below their warning levels and stayed there for 30 minutes.
- Outcome record (HTML list): 3:14 PM — Fan bank B restored to 100% output. 5:04 PM — The 30-minute stability check passed. 5:07 PM — Owen Pike confirmed the repair. 5:09 PM — Ticket INC0012107 closed, 2 hours 58 minutes after opening.
- Status in page text: `Ticket INC0012107` / `Closed` and `Transformer T2` / `Amber`.
- Closing sentence: The cooling fault was resolved. T2 remained amber because T1 was still out for maintenance and T2 was still carrying nearly its full load.

**Editorial rules for this example, on every route that uses it**
- It is a T2 cooling failure, or thermal breach, during T1’s planned outage. T2 kept carrying load. Nothing shows a loss of power to customers; do not say an outage was prevented and do not quantify savings.
- 18,400 customers are the customers served by feeders F1–F4.
- 91% is the confidence of the crew recommendation. 127.7 °C is the observed hot-spot peak. 128.5 °C is the projected hot-spot temperature if the fault had continued.
- Use the displayed times without a time-zone label. The rule fired at 2:10 PM (the overview capture is from 2:12 PM); the ticket closed at 5:09 PM (the final capture is from 5:16 PM).
- No third-party ticket-system name in crops, copy, captions, or alt text. Use Infinit-Signal, Singularity, Infinit-Flow, and Infinit-Control in HTML.
- Crops only: nothing is redrawn, no status or text is changed, and pictured application buttons are not website controls.
- Open point: the LC3 Selected Ticket panel itself reads `Infinite Flow · Power Distribution` in its `Opened By` row. It is shown as captured.

## Product image presentation (2026-12-01)

This supersedes the earlier statements on this page about per-image captions, the audience line, and the enlarged viewer.

- No product image has an enlarge control, lightbox, or zoom. The view selectors are the only controls.
- Product images are crops on the interface’s own panel edges, without the application header or navigation, in a plain frame: thin neutral border, 8-pixel radius, no shadow.
- `/our-service`: the two Cloud Operations team views keep their selectors and the group label `Last Mile Cloud Operations team views`. Their captions (`Site connectivity, incoming data, named contacts and recent interactions in one working view.` and `A shared view of connected sites, open issues and platform telemetry.`) are removed because they listed what the screens show. No line sits beneath the pair; the group label is what identifies them as internal team views. At 900 pixels and below the views show the Site Footprint panel and the top of the Open Issues list.
- No page shows an `Example operating data` line or any variant of it (directed 2026-12-01). The scenario is still example data; that is now recorded only in the claims registry and this contract, not on the pages.
- `/how-it-works`: the image area of each chapter keeps one height when the view changes.
- Text under a transformer image runs the full width of that image, with no narrower measure: each caption is exactly as wide as its image, and in chapter 4 the repair paragraph and the outcome record span the chart.
- Alt text is one sentence on what the image demonstrates. Figures, times, and status meanings a reader needs are in HTML.
- Known limits at phone width, where the supplied captures have no narrower crop that keeps the content: the LC4 and LC7 temperature charts (time axis), the LC3 Selected Ticket panel (two columns of fields), and the LC5 decision list in the walkthrough (through the Ticket column). Their captions and the chapter 4 copy carry the facts.

## Conversion behavior

Use `ContactLastMileForm` and `submitContactEmail` (`/api/contact.php`) to deliver all contact, demo, and private-beta inquiries directly to `contact@lastmileinc.ai` with structured headers and JSON payload for Exchange automation, without any reliance on HubSpot. Upon submission, thank the visitor (`Thank you for reaching out.`) and let them know the team will be with them shortly (`We have received your message and will be with you shortly.`).

The demo and beta routes must not link back to themselves on preview.lastmileinc.ai. Place the inquiry form on the corresponding route and carry a distinct demo or private-beta intent in the existing message payload.

## Visual and access scope

Carry the approved light design across these routes, with responsive navigation, keyboard-accessible tabs, and code-native operational response and service channel cards (until verified product screenshots are supplied). Keep existing platform, product, reference, resource, contact, and legal routes accessible. Deeper existing pages retain their established layout in this review increment.

The founder’s test server is reached through preview.lastmileinc.ai and runs Vite on port 5173. The project must support that exact hostname and port without opening host access to arbitrary domains. Repository changes are authorized; merging and server deployment remain separate actions.
