import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { SEO } from "@/app/components/SEO";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProductViewExplorer, ProductViewFigure } from "@/app/components/makeover/ProductViews";
import { PageIntro, ClosingCTA } from "@/app/components/makeover/SiteShell";
import { incidentChapters, incidentViews } from "@/app/content/transformerIncident";
import "@/styles/how-it-works-ring.css";
import "@/styles/supporting-pages.css";
import "@/styles/transformer-incident.css";

type RingStage = {
  number: string;
  id: string;
  name: string;
  explanation: string;
  anchorX: number;
  anchorY: number;
  lineEndX: number;
  lineEndY: number;
  labelX: string;
  labelY: string;
  labelTransform: string;
  mobileX: string;
  mobileY: string;
  hitPolygon: string;
};

const ringStages: RingStage[] = [
  {
    number: "1",
    id: "evidence",
    name: "Evidence",
    explanation:
      "Capture the signals, observations, and records that show what is happening.",
    anchorX: 783,
    anchorY: 208,
    lineEndX: 695,
    lineEndY: 112,
    labelX: "34.07%",
    labelY: "9.66%",
    labelTransform: "translate(-50%, -100%)",
    mobileX: "36.5%",
    mobileY: "12.0%",
    hitPolygon: "620,250 1020,145 1020,375 740,430",
  },
  {
    number: "2",
    id: "understand",
    name: "Understand",
    explanation:
      "Connect the evidence to the equipment, dependencies, and operating history.",
    anchorX: 1255,
    anchorY: 211,
    lineEndX: 1345,
    lineEndY: 112,
    labelX: "65.93%",
    labelY: "9.66%",
    labelTransform: "translate(-50%, -100%)",
    mobileX: "63.5%",
    mobileY: "12.0%",
    hitPolygon: "1020,145 1440,260 1300,435 1020,375",
  },
  {
    number: "3",
    id: "decide",
    name: "Decide",
    explanation:
      "Determine the appropriate response and the authority required.",
    anchorX: 1596,
    anchorY: 580,
    lineEndX: 1676,
    lineEndY: 580,
    labelX: "82.16%",
    labelY: "50.0%",
    labelTransform: "translate(0%, -50%)",
    mobileX: "84.5%",
    mobileY: "50.0%",
    hitPolygon: "1450,275 1615,580 1445,885 1295,720 1320,580 1300,440",
  },
  {
    number: "4",
    id: "coordinate",
    name: "Coordinate",
    explanation:
      "Align responsibilities, approvals, and work across people and systems.",
    anchorX: 1257,
    anchorY: 952,
    lineEndX: 1345,
    lineEndY: 1048,
    labelX: "65.93%",
    labelY: "90.34%",
    labelTransform: "translate(-50%, 0%)",
    mobileX: "63.5%",
    mobileY: "88.5%",
    hitPolygon: "1020,785 1300,725 1435,900 1020,1015",
  },
  {
    number: "5",
    id: "act",
    name: "Act",
    explanation:
      "Carry out the authorized response and record what was done.",
    anchorX: 785,
    anchorY: 948,
    lineEndX: 695,
    lineEndY: 1048,
    labelX: "34.07%",
    labelY: "90.34%",
    labelTransform: "translate(-50%, 0%)",
    mobileX: "36.5%",
    mobileY: "88.5%",
    hitPolygon: "740,725 1020,785 1020,1015 620,900",
  },
  {
    number: "6",
    id: "verify",
    name: "Verify",
    explanation:
      "Check operating evidence to determine whether the intended result was achieved.",
    anchorX: 466,
    anchorY: 580,
    lineEndX: 386,
    lineEndY: 580,
    labelX: "18.92%",
    labelY: "50.0%",
    labelTransform: "translate(-100%, -50%)",
    mobileX: "16.5%",
    mobileY: "50.0%",
    hitPolygon: "610,275 740,440 720,580 740,720 610,885 445,580",
  },
];

const chapterSizes = "(max-width: 800px) calc(100vw - 40px), (max-width: 1020px) calc(100vw - 74px), 972px";
const repairChartSizes = "(max-width: 640px) calc(100vw - 40px), (max-width: 1150px) calc(100vw - 138px), 1100px";
const repairChecksSizes = "(max-width: 1020px) calc(100vw - 138px), 560px";

/** What the ticket record shows after the repair, in the order it happened. */
const repairRecord = [
  ["3:14 PM", "Fan bank B restored to 100% output."],
  ["5:04 PM", "The 30-minute stability check passed."],
  ["5:07 PM", "Owen Pike confirmed the repair."],
  ["5:09 PM", "Ticket INC0012107 closed, 2 hours 58 minutes after opening."],
] as const;

export function HowItWorksPage() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const labelRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeStage = ringStages[selectedIndex];

  const handleStageKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % ringStages.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + ringStages.length) % ringStages.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = ringStages.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedIndex(nextIndex);
      labelRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <>
      <SEO
        title={"How Last Mile works | From warning to result"}
        description={"Follow an issue through the Accountable Operations Loop: understand it, coordinate the response, and verify the physical outcome."}
        canonicalPath="/how-it-works"
        robots="noindex, nofollow"
      />
      <main id="main">
        <PageIntro
          label="HOW LAST MILE WORKS"
          title="A warning should"
          accent="start a response."
          description="We have developed a structured method to keep your teams in command and control of your complex operations.  We call it the Accountable Operations Loop."
        >
          <div className="hero-actions">
            <a className="button" href="/demo">
              Request a demo <ArrowUpRight size={18} />
            </a>
            <a className="text-link" href="#transformer-incident">
              Follow one issue <ArrowRight size={18} />
            </a>
          </div>
        </PageIntro>

        <section
          className="ao-ring-section"
          aria-labelledby="accountable-operations-ring-title"
        >
          <div className="wrap ao-ring-layout">
            <div className="ao-ring-visual-col">
              <div
                className="ao-ring-stage"
                role="tablist"
                aria-label="Accountable Operations stages"
              >
                <img
                  className="ao-ring-artwork"
                  src="/images/platform/accountable-operations-loop-v3.png"
                  alt="Six-segment dimensional Accountable Operations ring"
                  width={1672}
                  height={941}
                />

                <svg
                  className="ao-ring-svg"
                  viewBox="0 0 2040 1160"
                  aria-hidden="true"
                >
                  {ringStages.map((stage, index) => {
                    const isActive = index === selectedIndex;
                    return (
                      <g key={stage.id}>
                        <polygon
                          className="ao-ring-hit-wedge"
                          points={stage.hitPolygon}
                          onClick={() => setSelectedIndex(index)}
                        />
                        <line
                          className={`ao-ring-leader${isActive ? " is-active" : ""}`}
                          x1={stage.anchorX}
                          y1={stage.anchorY}
                          x2={stage.lineEndX}
                          y2={stage.lineEndY}
                        />
                        <circle
                          className={`ao-ring-anchor-outer${isActive ? " is-active" : ""}`}
                          cx={stage.anchorX}
                          cy={stage.anchorY}
                          r={isActive ? 9 : 7}
                        />
                        <circle
                          className={`ao-ring-anchor-dot${isActive ? " is-active" : ""}`}
                          cx={stage.anchorX}
                          cy={stage.anchorY}
                          r={isActive ? 4.5 : 3.5}
                        />
                      </g>
                    );
                  })}
                </svg>

                <div className="ao-ring-center" aria-hidden="true">
                  <span className="ao-ring-center-title">
                    ACCOUNTABLE OPERATIONS
                  </span>
                  <span className="ao-ring-center-subtitle">
                    From first warning to verified result
                  </span>
                </div>

                {ringStages.map((stage, index) => {
                  const isActive = index === selectedIndex;
                  const style = {
                    "--label-x": stage.labelX,
                    "--label-y": stage.labelY,
                    "--label-transform": stage.labelTransform,
                    "--mobile-x": stage.mobileX,
                    "--mobile-y": stage.mobileY,
                  } as CSSProperties;

                  return (
                    <button
                      key={stage.id}
                      ref={(el) => {
                        labelRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`ao-stage-tab-${stage.id}`}
                      aria-selected={isActive}
                      aria-controls={`ao-stage-panel-${stage.id}`}
                      className="ao-ring-label"
                      style={style}
                      onClick={() => setSelectedIndex(index)}
                      onKeyDown={(event) => handleStageKeyDown(event, index)}
                    >
                      <span className="ao-ring-label-num">{stage.number}.</span>
                      <span className="ao-ring-label-text">{stage.name}</span>
                    </button>
                  );
                })}
              </div>

              <p className="ao-ring-mobile-subtitle">
                From first warning to verified result
              </p>

              <div
                className="ao-ring-mobile-selector"
                role="group"
                aria-label="Select an Accountable Operations stage"
              >
                {ringStages.map((stage, index) => {
                  const isActive = index === selectedIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      className="ao-ring-mobile-btn"
                      aria-pressed={isActive}
                      onClick={() => setSelectedIndex(index)}
                    >
                      <span className="ao-ring-mobile-btn-num">
                        {stage.number}.
                      </span>
                      <span>{stage.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ao-ring-header">
              <h2 id="accountable-operations-ring-title">
                Accountable Operations
              </h2>
              <p className="ao-ring-supporting">
                Keep evidence, decisions, coordinated work, and verification
                connected throughout the response.
              </p>
            </div>

            <div className="ao-ring-copy-col">
              <div
                className="ao-ring-detail-card"
                role="tabpanel"
                id={`ao-stage-panel-${activeStage.id}`}
                aria-labelledby={`ao-stage-tab-${activeStage.id}`}
              >
                <div className="ao-ring-detail-top">
                  <span className="ao-ring-detail-step">
                    {activeStage.number}. {activeStage.name}
                  </span>
                </div>
                <h3>{activeStage.name}</h3>
                <p>{activeStage.explanation}</p>
              </div>

              <p className="ao-ring-milestone-note">
                Completed work is one milestone. Operating evidence determines
                whether recovery is established or further response is needed.
              </p>
            </div>
          </div>
        </section>

        <section
          id="transformer-incident"
          className="lm-incident wrap section-space"
          aria-labelledby="transformer-incident-title"
        >
          {/* Earlier links to this position on the page used this name. */}
          <span id="follow-the-response" className="lm-incident-alias" />
          <header className="lm-incident-intro">
            <p className="eyebrow">INSIDE THE PLATFORM</p>
            <h2 id="transformer-incident-title">
              Follow a transformer incident from warning to verified repair.
            </h2>
            <p className="lm-incident-lead">
              Transformer T1 is out for planned maintenance. T2 is carrying
              nearly its full rated load when one of its cooling fan banks
              fails. Follow the readings, the crew decision, and the checks
              that let the operator close the ticket.
            </p>
            <p className="lm-incident-source">
              Product screens shown with example operating data.
            </p>
          </header>

          {incidentChapters.map((chapter, index) => (
            <article
              className="lm-incident-chapter"
              key={chapter.id}
              aria-labelledby={`incident-chapter-${chapter.id}`}
            >
              <div className="lm-incident-chapter-head">
                <p className="eyebrow">CHAPTER {index + 1}</p>
                <h3 id={`incident-chapter-${chapter.id}`}>{chapter.title}</h3>
              </div>
              <ProductViewExplorer
                views={chapter.views}
                label={`Views for chapter ${index + 1}: ${chapter.title}`}
                sizes={chapterSizes}
                showAudience={false}
              />
            </article>
          ))}

          <article
            className="lm-incident-chapter lm-incident-chapter--verify"
            aria-labelledby="incident-chapter-verify"
          >
            <div className="lm-incident-chapter-head">
              <p className="eyebrow">CHAPTER 4</p>
              <h3 id="incident-chapter-verify">
                Verify the repair before closing the ticket
              </h3>
            </div>

            {/* The one wide image on the page: both curves have to be followed across time. */}
            <ProductViewFigure
              view={incidentViews.verifiedRepair}
              className="lm-incident-chart"
              sizes={repairChartSizes}
              showAudience={false}
            />

            <div className="lm-incident-outcome">
              <p className="lm-incident-outcome-copy">
                Crew 2 replaced the failed run contactor on fan motor 2B. Fan
                bank B returned to full output at 3:14 PM. T2’s hot-spot peaked
                at 127.7 °C. The earlier projection if the fault continued was
                128.5 °C. After the repair, both temperatures fell below their
                warning levels and stayed there for 30 minutes.
              </p>
              <ol className="lm-incident-record" aria-label="Outcome record">
                {repairRecord.map(([time, event]) => (
                  <li key={time}>
                    <span className="lm-incident-record-time">{time}</span>
                    <span>{event}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lm-incident-close">
              {/* Left out on phones, where the table is too wide to read; the record above states the same checks. */}
              <ProductViewFigure
                view={incidentViews.validationChecks}
                className="lm-incident-checks"
                sizes={repairChecksSizes}
                showAudience={false}
              />
              <div className="lm-incident-status">
                <dl aria-label="Where things stood when the ticket closed">
                  <div>
                    <dt>Ticket INC0012107</dt>
                    <dd>Closed</dd>
                  </div>
                  <div>
                    <dt>Transformer T2</dt>
                    <dd>Amber</dd>
                  </div>
                </dl>
                <p>
                  The cooling fault was resolved. T2 remained amber because T1
                  was still out for maintenance and T2 was still carrying nearly
                  its full load.
                </p>
              </div>
            </div>
          </article>

          <p className="lm-incident-more">
            <a className="text-link" href="/use-cases/data-center-cooling">
              Explore cooling reference <ArrowRight size={15} aria-hidden="true" />
            </a>
          </p>
        </section>

        <ClosingCTA
          title="Bring your team’s next question."
          text="Let’s walk through how a response could work in your operation."
        />
      </main>
    </>
  );
}
