import { useParams } from "react-router";
import { SEO } from "@/app/components/SEO";
import { EditorialHero, NextStep } from "@/app/components/NarrativeComponents";
import { OperatingUseCaseBody } from "@/app/components/OperatingUseCaseBody";
import {
  getOperatingScenario,
  type OperatingScenario,
  type OperatingScenarioKey,
} from "@/app/pages/platformReferenceData";
import { createBreadcrumbSchema } from "@/app/lib/structuredData";
import { NotFound } from "./NotFound";
import "@/styles/use-case-page.css";

type UseCaseIntroConfig = {
  headline: string;
  supportingCopy: string;
  imageBasename: string;
  imageWidth: number;
  imageHeight: number;
  aspect: "16-10" | "16-9";
  imageAlt: string;
  captionContext: string;
};

const useCaseIntroConfigs: Partial<Record<OperatingScenarioKey, UseCaseIntroConfig>> = {
  air: {
    headline: "Keep compressed-air issues connected to the response.",
    supportingCopy:
      "Bring operating signals, equipment context, and coordinated work together so teams can follow a pressure issue through investigation, action, and verification.",
    imageBasename: "manufacturing-compressed-air",
    imageWidth: 1024,
    imageHeight: 640,
    aspect: "16-10",
    imageAlt:
      "Industrial compressor room with compressed-air header piping and pressure monitoring context",
    captionContext: "Compressed-air header and distribution context",
  },
  refrigeration: {
    headline: "Carry refrigeration issues through to verified recovery.",
    supportingCopy:
      "Connect abnormal conditions to the affected equipment, responsible teams, and follow-up evidence so completed work can be checked against the operating result.",
    imageBasename: "cold-storage-refrigeration-v2",
    imageWidth: 1024,
    imageHeight: 576,
    aspect: "16-9",
    imageAlt:
      "Cold-storage refrigeration piping, insulated headers, and temperature-controlled facility equipment",
    captionContext: "Cold-storage refrigeration context",
  },
  wastewater: {
    headline: "Keep lift-station response coordinated.",
    supportingCopy:
      "Connect station conditions, equipment context, and response work so teams can understand what needs attention and track the result.",
    imageBasename: "municipal-wastewater",
    imageWidth: 1024,
    imageHeight: 640,
    aspect: "16-10",
    imageAlt:
      "Municipal wastewater lift station with wet-well pumping infrastructure and control monitoring context",
    captionContext: "Lift-station pumping and wet-well context",
  },
};

function UseCaseIntroMedia({ config }: { config: UseCaseIntroConfig }) {
  const { imageBasename, imageWidth, imageHeight, aspect, imageAlt, captionContext } = config;
  return (
    <figure className="uc-intro-media">
      <div className="uc-intro-media__frame" data-aspect={aspect}>
        <picture>
          <source
            type="image/avif"
            srcSet={`/images/use-cases/${imageBasename}-640.avif 640w, /images/use-cases/${imageBasename}-800.avif 800w, /images/use-cases/${imageBasename}-1024.avif 1024w`}
            sizes="(max-width: 1020px) calc(100vw - 40px), 660px"
          />
          <source
            type="image/webp"
            srcSet={`/images/use-cases/${imageBasename}-640.webp 640w, /images/use-cases/${imageBasename}-800.webp 800w, /images/use-cases/${imageBasename}-1024.webp 1024w`}
            sizes="(max-width: 1020px) calc(100vw - 40px), 660px"
          />
          <img
            src={`/images/use-cases/${imageBasename}.webp`}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <figcaption className="uc-intro-media__caption">
        <span>{captionContext}</span>
      </figcaption>
    </figure>
  );
}

function CoolingIntroSummary({ scenario }: { scenario: OperatingScenario }) {
  return (
    <section className="lm-v2-note" aria-label="Cooling scenario summary">
      <span>Operating scenario</span>
      <h3>{scenario.condition}</h3>
      <p>{scenario.conditionDetail}</p>
      <dl className="lm-scenario-identity">
        {scenario.identity.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function OperatingUseCasePage() {
  const { useCaseSlug } = useParams();
  const scenario = getOperatingScenario(useCaseSlug ?? "");
  if (!scenario) return <NotFound />;

  const introConfig = useCaseIntroConfigs[scenario.key];
  const heroTitle =
    scenario.key === "cooling"
      ? "When a normal temperature hides a cooling problem."
      : introConfig
        ? introConfig.headline
        : scenario.thesis;
  const heroIntro = introConfig
    ? introConfig.supportingCopy
    : "Connect equipment status, facilities response, and post-work checks so the team can verify that backup cooling protection has been restored.";

  const description = `${scenario.operatingProblem}: a Last Mile operating scenario showing how equipment readings, team responsibilities, coordinated work, and recovery verification stay connected.`;

  return (
    <>
      <SEO
        title={`${scenario.menuLabel} | Last Mile`}
        description={description}
        canonicalPath={scenario.route}
        keywords={`${scenario.operatingProblem}, industrial operational intelligence, work-order closure versus physical recovery, condition-to-outcome accountability`}
        jsonLd={createBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Use Cases", path: "/use-cases" },
          { name: scenario.menuLabel, path: scenario.route },
        ])}
      />
      <article className={`lm-v2-page lm-use-case-page${introConfig ? " lm-use-case-page--intro-updated" : ""}`}>
        <EditorialHero
          eyebrow={`${scenario.industry} · Operating scenario`}
          title={heroTitle}
          intro={heroIntro}
          primary={{ label: "Discuss your operation", to: `/contact?intent=operation&scenario=${scenario.slug}` }}
          secondary={{ label: "All operating scenarios", to: "/use-cases" }}
          visual={introConfig ? <UseCaseIntroMedia config={introConfig} /> : <CoolingIntroSummary scenario={scenario} />}
        />

        {/* 1 to 4: what needs attention, who responds, how the response stays connected, how recovery is checked */}
        <OperatingUseCaseBody scenario={scenario} />
        {/* 5. One relevant CTA */}
        <NextStep
          title="Start with one operating challenge."
          copy="Tell us what happens today, which systems are involved, and where the response loses continuity."
          label="Discuss your operation"
          to={`/contact?intent=operation&scenario=${scenario.slug}`}
          secondary={{ label: "Explore Resources", to: "/resources" }}
        />
      </article>
    </>
  );
}
