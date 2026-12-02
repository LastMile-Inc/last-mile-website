---
content_id: PAGE-USECASES-001
status: approved
owner: Use-Case Product Marketing
last_reviewed: 2026-12-02
claim_maturity: [demonstrated]
depends_on: [USECASE-DC-COOLING-001, USECASE-WW-001, USECASE-AIR-001, USECASE-COLD-001, CLAIMS-REGISTRY-001]
used_by: [/industries]
---

# Operating Use Cases: Shared Presentation Contract

## Where the use cases are published

Directed on 2026-12-02: the four operating use cases are shown on `/industries`, one under each industry tab, directly beneath the industry introduction. The standalone use-case pages and the `/use-cases` index are retired because they duplicated this content.

| Industry tab | Address | Use case |
| --- | --- | --- |
| Manufacturing | `/industries#manufacturing` | Compressed-air loss |
| Data centers | `/industries#data-centers` | Cooling redundancy |
| Cold storage | `/industries#cold-storage` | Refrigeration capacity |
| Municipal wastewater | `/industries#municipal-wastewater` | Pumping capacity |

## Retired addresses

Each of these redirects permanently to its industry tab and is not a sitemap destination:

- `/use-cases` -> `/industries`
- `/use-cases/data-center-cooling`, `/data-center-cooling`, `/use-cases/data-centers` -> `/industries#data-centers`
- `/use-cases/municipal-wastewater`, `/use-cases/wastewater-lift-station` -> `/industries#municipal-wastewater`
- `/use-cases/manufacturing-compressed-air`, `/use-cases/manufacturing`, `/use-cases/compressed-air-header` -> `/industries#manufacturing`
- `/use-cases/cold-storage-refrigeration`, `/use-cases/cold-storage`, `/use-cases/cold-storage-evaporator` -> `/industries#cold-storage`

## Shared structure

Each use case renders four parts through one component (`src/app/components/OperatingUseCaseBody.tsx`), from the typed scenario registry:

1. **What needs attention**: the operating issue, the responsible role, and the evidence table. Beneath the table, a footnote explains the asterisks in the `Site reference basis` column and names the scenario's published reference(s) without linking to them.
2. **Who needs to respond**: roles and the systems that keep their existing responsibilities.
3. **How the response stays connected**: the Accountable Operations Loop artwork with its six stage names (Evidence, Understand, Decide, Coordinate, Act, Verify), above six stage panels showing AUTO / ASSIST / HUMAN AUTHORITY.
4. **How recovery is checked**: recovery criteria and how the outcome is recorded.

No longer shown, because they belonged to the standalone pages: the per-use-case introduction and photograph, the top notice that the scenario is illustrative, the link to the concept article `Why closing a ticket isn't the same as fixing the problem`, the linked reference sources, and the closing call to action.

## Publication boundary

All four are controlled Last Mile reference scenarios. They are not customer case studies, production deployments, savings claims, regulatory results, or proof of validated named integrations. Numerical values consume the matching canonical use-case object through one typed scenario registry. The reference values marked with an asterisk are example site values; each site sets its own.
