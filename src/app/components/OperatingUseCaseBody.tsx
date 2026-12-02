import { ExternalLink } from "lucide-react";
import { EditorialSection, InlineLink } from "@/app/components/NarrativeComponents";
import { AccessibleDataTable } from "@/app/components/OperatingScenarioComponents";
import { ragLabel, type OperatingScenario, type OperatingScenarioKey } from "@/app/pages/platformReferenceData";
import "@/styles/use-case-page.css";

const attention: Record<OperatingScenarioKey, { title: string; intro: string }> = {
  air: {
    title: "Find the air loss before production does.",
    intro:
      "Compressed-air demand stays higher than expected after production stops, while header pressure falls in one plant zone. Combining compressor output, zone pressure, and the production schedule points to a distribution or demand-side loss rather than compressor inefficiency.",
  },
  cooling: {
    title: "A normal room temperature can hide a loss of backup cooling capacity.",
    intro:
      "Hall 3 remains within its recommended inlet temperature range for ASHRAE Class A1 to A4 equipment, but secondary pump CHWP-02 failed to start when commanded and loop differential pressure is falling.",
  },
  wastewater: {
    title: "Running status alone does not confirm pumping capacity.",
    intro:
      "Duty pump P-102 reports running, but elevated motor current, low discharge flow, and a rising wet-well level show that pumping capacity is degraded while standby capacity is unavailable.",
  },
  refrigeration: {
    title: "Room air temperature is often a late warning of refrigeration trouble.",
    intro:
      "Freezer room air is beginning to rise while low suction pressure, elevated superheat, low fan current, and a delayed defrost cycle point to degraded evaporator capacity before product temperature exceeds its site threshold.",
  },
};

/**
 * The four parts of an operating use case: what needs attention, who responds,
 * how the response stays connected, and how recovery is checked. Shared by the
 * use-case page and the Industries page, so the scenario is written once.
 */
export function OperatingUseCaseBody({ scenario, embedded = false }: {
  scenario: OperatingScenario;
  /**
   * Set where the use case sits inside another page (the Industries tabs). Part 3 then shows the
   * Accountable Operations Loop image in place of its arrow heading, the evidence table gets a
   * footnote naming its reference, and the links out of the page (the concept article and the
   * linked reference sources) are left off.
   */
  embedded?: boolean;
}) {
  const { title: attentionTitle, intro: attentionIntro } = attention[scenario.key];
  const evidenceRows = scenario.incident.map((item) => [item.name, item.value, item.reference, ragLabel(item)]);
  // Explains the asterisks in the table's "Site reference basis" column, naming the published reference without linking out.
  const references = scenario.referenceBasis
    .map((source) => `${source.label} (${source.note.charAt(0).toLowerCase()}${source.note.slice(1).replace(/\.$/, "")})`)
    .join("; ");
  const referenceFootnote = `* Example site values for this scenario; each site sets its own limits. Reference: ${references}.`;
  const responseIntro = "The Accountable Operations Loop keeps the issue, approvals, and work connected across teams from the initial warning through post-work verification.";
  const responseStages = (
    <ol className="lm-response-stages" aria-label="Accountable Operations stages, modes, and responsible parties">
      {scenario.response.map((step, index) => (
        <li key={step.stage}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{step.stage}</h3>
            <strong>{`${step.mode} · ${step.product}`}</strong>
            <p>{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {/* 1. What needs attention */}
      <EditorialSection eyebrow="1. WHAT NEEDS ATTENTION" title={attentionTitle} intro={attentionIntro} tone="grid">
        <div className="lm-v2-columns-2">
          <article className="lm-v2-note">
            <span>Operating issue</span>
            <h3>{scenario.condition}</h3>
            <p>{scenario.conditionDetail}</p>
          </article>
          <article className="lm-v2-note">
            <span>Responsible role</span>
            <h3>{scenario.owner}</h3>
            <p>
              One responsible role stays visible across the response while local control, maintenance records, and field safety remain with the customer&apos;s established systems and people.
            </p>
          </article>
        </div>
        <AccessibleDataTable
          caption={`${scenario.menuLabel}: incident evidence and site reference basis (snapshot at issue qualification)`}
          headers={["Measurement", "Observed reading", "Site reference basis", "Status"]}
          rows={evidenceRows}
        />
        {embedded && <p className="lm-use-case-footnote">{referenceFootnote}</p>}
      </EditorialSection>

      {/* 2. Who needs to respond */}
      <EditorialSection
        eyebrow="2. WHO NEEDS TO RESPOND"
        title="Clear ownership across people and connected systems."
        intro="Each role and system contributes specific information while keeping its established operational and safety responsibilities."
      >
        <div className="lm-people-authority">
          {scenario.people.map((person) => (
            <article key={person.role}>
              <h3>{person.role}</h3>
              <p>{person.authority}</p>
            </article>
          ))}
        </div>
        <div className="lm-systems-retained">
          {scenario.systems.map((system) => (
            <article key={system.name} className="lm-v2-note">
              <span>{system.name}</span>
              <p>{system.evidence}</p>
              <small>Retains: {system.retains}</small>
            </article>
          ))}
        </div>
      </EditorialSection>

      {/* 3. How the response stays connected */}
      {embedded ? (
        <section className="lm-v2-section lm-v2-section--grid" aria-label="How the response stays connected">
          <div className="lm-v2-container">
            <header className="lm-v2-section__head lm-use-case-loop-head">
              <div>
                <p className="lm-eyebrow">3. HOW THE RESPONSE STAYS CONNECTED</p>
                <p>{responseIntro}</p>
              </div>
              {/* The ring with its six stage names around it, in loop order: 1 and 2 above, 3 right, 4 and 5 below, 6 left. */}
              <figure className="lm-use-case-loop" aria-label="The Accountable Operations Loop: six connected stages">
                <img
                  src="/images/platform/accountable-operations-loop-v3-on-light-800.webp"
                  srcSet="/images/platform/accountable-operations-loop-v3-on-light-480.webp 480w, /images/platform/accountable-operations-loop-v3-on-light-800.webp 800w"
                  sizes="300px"
                  alt=""
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                />
                <ol>
                  {scenario.response.map((step, index) => (
                    <li key={step.stage}><span>{index + 1}</span>{step.stage}</li>
                  ))}
                </ol>
              </figure>
            </header>
            {responseStages}
          </div>
        </section>
      ) : (
        <EditorialSection
          eyebrow="3. HOW THE RESPONSE STAYS CONNECTED"
          title="Evidence → Understand → Decide → Coordinate → Act → Verify"
          intro={responseIntro}
          tone="grid"
        >
          {responseStages}
        </EditorialSection>
      )}

      {/* 4. How recovery is checked */}
      <EditorialSection
        eyebrow="4. HOW RECOVERY IS CHECKED"
        title="Completed work records the task. Operating measurements check the result."
        intro="Closing a work order or contractor dispatch records that the field task finished. Recovery is checked against subsequent equipment readings across the site's agreed observation period, while authorized personnel retain acceptance responsibility."
      >
        <div className="lm-v2-columns-2">
          <article className="lm-v2-note">
            <span>Recovery criteria ({scenario.stabilityPeriod})</span>
            <h3>What is checked after the work</h3>
            <ul className="lm-v2-list">
              {scenario.recoveryCriteria.map((criterion) => (
                <li key={criterion}>{criterion}</li>
              ))}
            </ul>
          </article>
          <article className="lm-v2-note">
            <span>Post-work evaluation</span>
            <h3>How the outcome is recorded</h3>
            <p>{scenario.resultSummary}</p>
            <p style={{ marginTop: "12px" }}>
              If required readings are missing, stale, or still outside the site&apos;s agreed range after the work order closes, the operating result remains unresolved. If the same abnormal condition returns within the configured follow-up window ({scenario.recurrenceWindow}), the issue can be reopened with its prior history intact.
            </p>
          </article>
        </div>
        {!embedded && (
          <>
            <div style={{ marginTop: "20px" }}>
              <InlineLink to="/resources/industrial-concepts/operational-outcome-thread">
                Read why a closed work order doesn&apos;t prove the problem is fixed
              </InlineLink>
            </div>
            <ul className="lm-reference-sources" style={{ marginTop: "24px" }}>
              {scenario.referenceBasis.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer">
                    <strong>{source.label}</strong>
                    <ExternalLink aria-hidden="true" />
                  </a>
                  <p>{source.note}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </EditorialSection>
    </>
  );
}
