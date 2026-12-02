---
content_id: PAGE-FLOW-001
status: approved
owner: Infinit-Flow Product Marketing
last_reviewed: 2026-12-01
claim_maturity: [designed, demonstrated, reference_architecture]
depends_on: [PROD-FLOW-001, CLAIMS-REGISTRY-001]
used_by: [/infinit-flow]
---

# Infinit-Flow Page Contract and Copy

## Job

Explain how Infinit-Flow coordinates tasks, approvals, and approved automated actions around a shared operational issue across people and systems—preserving responsibilities, approval gates, work status, and return evidence for the next step without implying unrestricted autonomous control or that returned work completion automatically establishes physical recovery.

## Hero

**Eyebrow:** INFINIT-FLOW

**H1:** Keep work moving across people and systems.

**Body:** Coordinate tasks, approvals, and approved automated actions around a shared operational issue—so responsibility, progress, and next steps stay connected.

**Hero visual:** `infinit-flow-control-room.png` (`1672×941`, `16:9` aspect ratio), delivered at `/images/platform/infinit-flow-control-room-{640,960,1280,1672}.{avif,webp}` with `.png` fallback and captioned `Concept illustration`.

## Main explanatory image (`orchestration-routing-web-v4`)

Directly below the hero introduction, render `Industrial Data Flow Network.png` (`1672×941`, delivered as `orchestration-routing-web-v4`, simplified replacement for `orchestration-routing-v3.png`; do not show both versions).

**Heading:** One response. Coordinated across the work.

**Body:** Connect the operating context to the people and systems involved in the response. Keep responsibilities, approvals, and updates visible as the work progresses.

**Live labels aligned to the composition:**
- Left: `Operating context`
- Central branching area: `Response rules and approvals`
- Destination area: `People and connected systems`
- Right return junction: `Progress and return evidence`

**Main product view (directed later on 2026-12-01; supersedes the illustration, its live labels, and the side-by-side crop described in this section):** under `You got workflows?  We do workflows.`, the flow designer canvas from `website-lc2-infinite-flow.png` (LC2) replaces the AI-generated concept illustration (`orchestration-routing-web-v4`). The crop (`transformer-workflow-canvas`) runs from the workflow's two inputs through its asset and rule steps, with the legend, centred at up to 760 pixels wide; at 900 pixels and below it shows the asset and rule steps alone (`transformer-workflow-rules`). It stops before the `Act And Tell` column and above the execution trace because both name a third-party ticket system, which stays out of public images. The caption `The power distribution workflow connects T2’s readings to the rules that open a ticket and notify the on-call operator.`, the note about configured connections, and the four columns (`Operating context`, `Rules and approvals`, `People and systems`, `Progress and evidence`) stay beneath the image.

**Earlier product view beside the introduction (2026-12-01, no longer shown separately):** beside this section’s heading and paragraph (`You got workflows?  We do workflows.`), show the power distribution workflow crop from `website-lc2-infinite-flow.png` (LC2; the Transformer T1 and T2 asset steps with the hot-spot and top-oil rule steps), delivered as `/images/product-views/transformer-workflow-rules-{480,640,803}.{avif,webp}` with a `.jpg` fallback through the shared `ProductViewFigure` component.

**Product view caption:** The power distribution workflow connects T2’s readings to the rules that open a ticket and notify the on-call operator.

**Disclosure line:** none (removed sitewide on 2026-12-01).

The crop shows example operating data from the Transformer T2 example (`CLM-CTRL-005`). It excludes the step that names a third-party ticket system. The full incident is told only on `/how-it-works#transformer-incident`. The routing illustration and its four columns stay below as the architectural explanation.

Preserve the three destination scenes and the right-hand return junction. Do not label the junction `Verified recovery`—returned updates and completed work do not automatically establish recovery. Do not imply that the illustration documents support for every enterprise integration.

## Authority and automation

**Heading:** Automate within the rules of your operation.

Explain documented permissions, approval requirements, and authorized automation in plain language (`CLM-FLOW-001`, `CLM-FLOW-002`, `CLM-FLOW-003`, `CLM-FLOW-004`, `CLM-OUTCOME-001`).

Distinguish:
- **Recommended action** (`ASSIST`): assemble evidence or recommend the next response for human review.
- **Approved action** (`HUMAN AUTHORITY`): retain physical-work, safety, LOTO, and control authority under customer policy (`Retain physical-work, safety, LOTO, and control authority under customer policy.`).
- **Executed action** (`AUTO`): execute only an authorized digital step that customer policy explicitly allows.

Explain in a concise editorial layout (rather than four nested feature cards) how every handoff preserves:
- Responsibility.
- Required approval.
- Work status.
- Return evidence for the next step (`When the field task or work order closes, Infinit-Flow asks Singularity to evaluate the configured return measurements. Work-system state is contextual evidence only; it cannot set the physical result.`).

## Exclusions

No claim of autonomous plant control, validated external connectors for every enterprise system, or that work completion alone proves physical recovery.
