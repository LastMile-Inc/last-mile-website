---
content_id: PAGE-CONTROL-001
status: approved
owner: Infinit-Control Product Marketing
last_reviewed: 2026-12-01
claim_maturity: [designed, demonstrated]
depends_on: [PROD-CONTROL-001, CLAIMS-REGISTRY-001]
used_by: [/infinit-control]
---

# Infinit-Control Page Contract and Copy

## Job

Show how Infinit-Control gives each role a clear, governed view of operating conditions, responsibilities, work, and outcomes—with the context and authority needed to respond—and clearly distinguishes work status from established operating recovery.

## Hero

**Eyebrow:** INFINIT-CONTROL

**H1:** Know what needs action. See what changed.

**Body:** Give each role a clear view of operating conditions, responsibilities, work, and outcomes—with the context and authority needed to respond.

**Hero visual (directed later on 2026-12-01; supersedes the next paragraph):** the whole Control Overview from `website-lc5-control-summary.png` (LC5), cropped to its content area without the navigation rail and application header (`transformer-control-overview`), beside the opening copy and drawn no wider than 640 pixels so it does not dominate. At 900 pixels and below it shows the decision list through the Priority column (`transformer-decision-priority`). No caption.

**Earlier hero visual (2026-12-01):** the decision list cropped from `website-lc5-control-summary.png` (LC5; the Open Issues, Decision Needed panel through the Ticket column, with Transformer T2 first), delivered as `/images/product-views/transformer-decision-queue-{480,640,960,1342}.{avif,webp}` with `.jpg` fallback, beside the opening copy on desktop and beneath it on narrower screens. It replaces the full-width `Asset_detail.png` figure of 2026-11-22, which stays in the `/platform` product explorer. It answers one question: what needs a decision?

At 900 pixels and below the crop stops after the Priority column (`transformer-decision-priority`) so the issue names and priorities stay readable on a phone.

**Hero image caption:** none.

**Disclosure line:** none (removed sitewide on 2026-12-01).

## Role-based explanation

Explain the questions each role needs answered using documented capabilities (`CLM-CTRL-001`, `CLM-CTRL-002`, `CLM-CTRL-003`) without implying unrestricted authority for every role:

- **Operators:** `What needs attention, and what can I do?`
- **Shift leads:** `Who owns the response, and where is progress blocked?`
- **Leaders:** `Where is risk accumulating, and what results have been established?`

## Shared oversight section (removed 2026-12-01)

The section `Keep the wider operation in view.`, with its paragraph and the full-width `hud.png` map view, is removed because it repeated the operations overview. `hud.png` is unpublished and its delivery files are no longer in `public/`; the original is preserved.

## Work status versus operating result

**Heading:** `The work is complete but, is the operation recovered?`

**Recovery chart (2026-12-01):** between the section introduction and the worked example, show the Temperatures panel cropped from `website-lc7-validated-fix.png` (LC7), delivered as `/images/product-views/transformer-verified-repair-{480,640,960,1280,1520}.{avif,webp}` with `.jpg` fallback. It answers the second question: what happened after the work?

**Text beside the chart:** Transformer T2 after the fan bank B repair. Both temperatures fell below their warning levels and stayed there for 30 minutes before the ticket was closed.

**Link beside the chart:** Follow the transformer incident — /how-it-works#transformer-incident

**Disclosure line:** none (removed sitewide on 2026-12-01).

Neither image has an enlarge control (2026-12-01). On a phone the chart’s own labels are too small to read; the sentence beside it states the result.

The two product views on this page come from the Transformer T2 example (`CLM-CTRL-005`): an example operating scenario with example data, not a customer result. The full incident is told only on `/how-it-works#transformer-incident`.

Keep the worked example and its interactive states. It remains the illustrative Cooling Loop B reference scenario and is separate from the transformer chart above it.

The technical-details disclosure is not shown on this page.

Include a concise illustrative example reusing the approved Cooling Loop B (`CHWP-02` / `SAP WO-18427`) reference scenario to show that:
- Work status and operating condition are distinct.
- Completed work may still require additional evidence (in the `Work complete · Stability in progress` state, `Why` states `Pressure and the required stability window have not met the recovery criteria.` without duplicating the `Operating result` summary).
- Recovery is established using the relevant operating evidence.

Include the exact statement:
`Completed work is one milestone. Operating evidence determines whether recovery is established or further response is needed.`

Label synthetic/reference examples as illustrative and preserve `CLM-OUTCOME-001` / `CLM-CTRL-003` (`Stale, quarantined, unresolved, or missing inputs are shown as No valid data and cannot support a recovered result.`).
