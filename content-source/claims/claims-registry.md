---
content_id: CLAIMS-REGISTRY-001
status: approved
owner: Product and Content Governance
last_reviewed: 2026-12-01
claim_maturity: [implemented, demonstrated, designed, reference_architecture, customer_specific, perspective, do_not_publish]
depends_on: [GOV-CLAIMS-001]
used_by: [all]
---

# Claims Registry

This registry is the canonical detailed claim authority beneath the review-site release gate in `content-source/public-claims.json`. It approves language, maturity, evidence scope, and prohibited inference. `data/content-control/route-claims.json` is a derivative route-use manifest, and every listed use must name a rendered source consumer whose published wording matches exactly. Empty evidence fields are not permission to publish at a higher state, and `do_not_publish` claims may never enter the route manifest.

## Category and platform

| Claim ID | Approved language | Maturity | Scope/evidence | Prohibited inference |
|---|---|---|---|---|
| CLM-CAT-001 | Last Mile is the Physical Operations Platform. | Designed / category position | Doctrine and four-product architecture | Market leadership or production adoption |
| CLM-CAT-002 | Last Mile is the orchestration layer for physical operations across existing OT, data, work, and service systems. | Designed | Platform architecture | Replaces every underlying system |
| CLM-CAT-003 | Last Mile connects condition to work to verified physical outcome. | Designed; Demonstrated in reference scenarios | Four use-case contracts | Customer production outcome |
| CLM-DATA-001 | Operational data is created once as an SSOM-conformant canonical record and consumed through governed contracts and projections. | Designed | Architecture baselines | All persistence is physically one database |
| CLM-OUTCOME-001 | Physical recovery is verified from required current return measurements, not ticket status. | Designed; Demonstrated | Outcome rules and use cases | Regulatory certification |
| CLM-VENDOR-001 | Last Mile is designed to operate across vendor ecosystems without requiring one automation, broker, historian, work, or service platform. | Designed / reference architecture | Source profiles and contracts | Every named vendor is validated |

## Infinit-Signal

| Claim ID | Approved language | Maturity | Scope/evidence | Prohibited inference |
|---|---|---|---|---|
| CLM-SIG-001 | Infinit-Signal consumes configured operational sources, preserves source evidence, qualifies time and quality, and creates SSOM-conformant records. | Designed | Product contract and architecture | Production connector availability |
| CLM-SIG-002 | Infinit-Signal is designed for MQTT, Sparkplug, OPC UA, historian, industrial platform, API, and file source families through versioned Source Platform Profiles. | Designed / reference architecture | Architecture | Certified compatibility |
| CLM-SIG-003 | The customer UNS remains the communication and discovery fabric; Infinit-Signal consumes configured subscriptions without claiming ownership of the namespace. | Designed / perspective | UNS source and product contract | Last Mile operates broker infrastructure |
| CLM-SIG-004 | Duplicate, stale, replayed, retained, unresolved, and invalid records receive explicit classifications and evidence. | Designed; Demonstrated only in reference scenario | Data-center qualification dataset | Measured production rates |
| CLM-SIG-005 | Infinit-Signal is designed for priority-aware 24x7 ingestion and backpressure isolation. | Designed | SLO architecture | “Massive scale” or production-grade without test evidence |

## Singularity / SSOM

| Claim ID | Approved language | Maturity | Scope/evidence | Prohibited inference |
|---|---|---|---|---|
| CLM-SSOM-001 | SSOM is an open, vendor-neutral semantic and evidence contract. | Designed | SSOM architecture | Standards-body adoption unless documented |
| CLM-SING-001 | Singularity is Last Mile's governed operational-memory and OT world-model product implementing SSOM. | Designed | Product and architecture contracts | Implemented production world model |
| CLM-SING-002 | Singularity preserves canonical identity, topology, conditions, evidence, time, and verified outcomes across systems. | Designed; Demonstrated in reference content | Architecture and scenarios | Universal digital twin |
| CLM-SING-003 | SSOM conformance and MQTT/Sparkplug compatibility are separate conformance domains. | Perspective / reference architecture | Eclipse specification and UNS paper | Certification in either domain |
| CLM-SING-004 | Cross-site learning is consent- and purpose-governed and cannot rewrite customer canonical facts. | Designed | Data Trust architecture | Current federated/data-space implementation |

## Infinit-Flow

| Claim ID | Approved language | Maturity | Scope/evidence | Prohibited inference |
|---|---|---|---|---|
| CLM-FLOW-001 | Infinit-Flow coordinates durable operational response across cases, tasks, approvals, systems, providers, and verification. | Designed | Architecture/backlog | Implemented connectors or deployments |
| CLM-FLOW-002 | Workflow binding is filtered by canonical type, capability, tenant, site, role, quality, and freshness. | Designed | Architecture | Arbitrary drag-and-drop binding |
| CLM-FLOW-003 | AUTO executes authorized digital steps; ASSIST prepares evidence or recommendations; HUMAN AUTHORITY retains governed physical and control authority. | Designed; Demonstrated in process maps | Doctrine and use cases | Autonomous plant control |
| CLM-FLOW-004 | Work completion begins verification; it does not establish the physical outcome. | Designed; Demonstrated | Use-case timelines | Work-system replacement |

## Infinit-Control

| Claim ID | Approved language | Maturity | Scope/evidence | Prohibited inference |
|---|---|---|---|---|
| CLM-CTRL-001 | Infinit-Control presents one accountable case with live state, evidence, ownership, work, and verified outcome. | Designed; Demonstrated in reference page spec | Product contract | Implemented product UI unless code evidence exists |
| CLM-CTRL-002 | Measurements display value, unit, reference, state, and operationally meaningful trend/freshness. | Designed; Demonstrated in reference datasets | Use-case contracts | Customer-specific thresholds |
| CLM-CTRL-003 | No-valid-data states prevent a healthy or recovered presentation. | Designed | Result rules | Automatic repair of source data |

## Implementation planning

| Claim ID | Approved language | Maturity | Scope/evidence | Prohibited inference |
|---|---|---|---|---|
| CLM-IMPL-001 | Reference implementation planning pages may present phased rollout models, staffing estimates, and parallel-run governance as planning aids rather than customer commitments. | Perspective / designed | PMO page contract | Customer savings guarantee or fixed deployment commitment |
| CLM-IMPL-002 | Last Mile Synapse is the implementation label for the open-protocol edge gateway workstream that stages source acquisition for Infinit-Signal during rollout. | Reference architecture | PMO page contract | Fifth released product, implemented connector catalog, or autonomous edge control |

## Industrial concepts

| Claim ID | Approved language | Maturity | Source |
|---|---|---|---|
| CLM-CONCEPT-UNS | UNS distributes and exposes current information; SSOM provides durable identity, meaning, provenance, and lifecycle continuity. | Perspective | Eclipse Sparkplug; supplied UNS/SSOM paper |
| CLM-CONCEPT-OPCUA | OPC UA information models and Companion Specifications are source semantics Last Mile should preserve and map. | Perspective | OPC Foundation |
| CLM-CONCEPT-AAS | AAS is an interoperable Industry 4.0 digital-twin implementation pattern; Singularity adds cross-system operational outcome memory. | Perspective | IDTA |
| CLM-CONCEPT-I50 | Industry 5.0 emphasizes human-centricity, sustainability, and resilience. | Perspective | European Commission |
| CLM-CONCEPT-THREAD | Last Mile's operational outcome thread complements broader lifecycle digital threads. | Perspective / Designed | NIST and platform architecture |
| CLM-CONCEPT-OTSEC | OT security must address physical performance, reliability, and safety requirements. | Perspective | NIST SP 800-82r3 |

## Buyer narrative and service model — September 2026 review

The founder authorized this review direction on 2026-09-25. The health-reporting and built-in-chat capabilities are founder-attested; product captures are still being collected. This records approval for review copy, not independent verification of implementation or production performance. Staffing and contact language is a service commitment as customers come online. No response-time, all-hours coverage, guaranteed early detection, competitor exclusivity, or achieved ranking is implied.

| Claim ID | Approved language | Maturity | Scope/evidence | Prohibited inference |
|---|---|---|---|---|
| CLM-CAT-004 | Accountable Operations describes a connected path from the first warning to a verified physical result. | Designed / category position | Founder-approved September 2026 website concept; existing outcome and authority boundaries | Established market category, exclusive provider, or customer results |
| CLM-SERVICE-001 | As customers come online, Last Mile will assign named Cloud Operations engineers who get to know their teams and priorities. | Designed | Founder service-model direction, 2026-09-25 | Guaranteed exclusive engineer, staffing ratio, or coverage schedule |
| CLM-SERVICE-002 | The platform is built to report its health to the operations team; when checks flag an issue, Last Mile reaches out directly. | Designed | Founder-attested platform capability and service direction; product evidence pending | Detection of every incident, guaranteed notice before customer awareness, or a response-time SLA |
| CLM-SERVICE-003 | Built-in chat connects customers and the Last Mile operations team in both directions. | Designed | Founder-attested capability; screenshot 05 pending | Guaranteed immediate response or continuously staffed chat |
| CLM-SERVICE-004 | Regular proactive conversations help Last Mile understand customers’ changing priorities and needs. | Designed | Founder service-model direction, 2026-09-25 | A fixed contact schedule before one is agreed |
| CLM-SERVICE-005 | Our ambition is to earn the highest customer service ratings in our field. | Perspective | Founder ambition, 2026-09-25 | Existing independent rating, hyperscaler status, or competitor comparison |
| CLM-SERVICE-006 | Good Service Remembers...Great Service Anticipates. | Perspective | Founder-supplied team service slogan, 2026-09-25 | A guarantee that every issue is anticipated |

## Product views — November 2026

Product screenshots were supplied on 2026-11-22 for the review site. They show example operating data for an example company; none of the values, sites, or names is customer evidence. The screenshots are shown unaltered apart from resizing and, for the two Cloud Operations team views, a bottom crop that removes the administrative shortcut and shell bar. The first trend capture (`Asset_Trend.png`) was withheld as internally inconsistent; a corrected capture supplied later the same day is published.

| Claim ID | Approved language | Maturity | Scope/evidence | Prohibited inference |
|---|---|---|---|---|
| CLM-CTRL-004 | Product views bring site status, equipment information, operating conditions, and the right contacts into one connected view, from the wider operation to the individual asset. | Demonstrated | Supplied product screenshots with example operating data, 2026-11-22 (`Ops.png`, `hud.png`, `Asset_detail.png`, corrected `Asset_Trend.png`) | Customer traction or deployments; example values as statistics or benchmarks; a functioning application on the page; completed work, approvals, or verified recovery; separate products for the globe and map presentations |
| CLM-SERVICE-007 | The Last Mile Cloud Operations team can review site connectivity, incoming data, and operational issues in one place, with site details and named contacts. | Demonstrated | Supplied Cloud Operations team screenshots with example operating data, 2026-11-22 (`cloud_OPS_hud.png`, `cloud_OPS_global.png`) | A view available to every customer role; guaranteed response time; all-hours coverage; unrestricted access to customer systems; automatic equipment control |

## Transformer incident walkthrough — December 2026

Seven product captures (LC1 to LC7) were supplied on 2026-12-01 for the review site. They follow one example incident with example operating data: a cooling failure on Transformer T2 at a Wichita substation while Transformer T1 is out for planned maintenance. Only crops cut on the interface's own panel edges are published; the full captures stay outside `public/` because, outside those panels, they name a third-party ticket system and spell the product names differently from the public website. Explanatory text is HTML outside the images. Nothing is redrawn and no displayed value is changed.

| Claim ID | Approved language | Maturity | Scope/evidence | Prohibited inference |
|---|---|---|---|---|
| CLM-CTRL-005 | Product screens follow one example transformer incident from the first thermal warning to a verified repair: the workflow rules that fired, the ticket and its on-call owner, a crew recommendation with its stated reasons, and the checks that passed before the operator closed the ticket. | Demonstrated | Seven supplied product captures with example operating data, 2026-12-01 (`website-lc1-operations-overview` through `website-lc7-validated-fix`), published as panel crops | A customer result, testimonial, or field performance; an outage prevented or any quantified saving; a loss of power to customers (T2 kept carrying load, and the 18,400 customers are those served by feeders F1–F4); the 91% score as anything other than the confidence shown for this crew recommendation; the 128.5 °C projection as an observed temperature (the observed peak is 127.7 °C); T2 back to normal when the ticket closed (it stayed amber while T1 was out); a functioning application on the page; support for a named third-party ticket system |

## Explicit do-not-publish claims

- Last Mile is already the global leader in operational intelligence.
- All named connectors are implemented, certified, or production-proven.
- Last Mile autonomously operates customer plants.
- Singularity contains customer-derived industry knowledge unless consent and evidence exist.
- The reference scenarios represent actual customers, savings, regulatory results, or avoided events.
- A former or current vendor is the foundation of the Last Mile Platform unless a current approved agreement and architecture record say so.
- The reference bands are universal industrial standards.
- A work order, alarm clear, command acknowledgement, or agent task proves physical recovery.
