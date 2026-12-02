import fs from "node:fs";
import path from "node:path";

const routeConsumers = new Map([
  ["/how-it-works", "src/app/pages/HowItWorksPage.tsx"],
  ["/industries", "src/app/pages/IndustriesPage.tsx"],
  ["/why-last-mile", "src/app/pages/WhyLastMilePage.tsx"],
  ["/our-service", "src/app/pages/OurServicePage.tsx"],
  ["/about", "src/app/pages/AboutPage.tsx"],
  ["/demo", "src/app/pages/DemoPage.tsx"],
  ["/private-beta", "src/app/pages/PrivateBetaPage.tsx"],

  ["/", "src/app/pages/HomePage.tsx"],
  ["/platform", "src/app/pages/PlatformPage.tsx"],
  ["/ecosystem", "src/app/pages/EcosystemPage.tsx"],
  ["/infinit-signal", "src/app/pages/InfinitSignalPage.tsx"],
  ["/singularity", "src/app/pages/SSOMPage.tsx"],
  ["/infinit-flow", "src/app/pages/InfinitFlowPage.tsx"],
  ["/infinit-control", "src/app/pages/InfinitControlPage.tsx"],
]);

// The operating scenarios are published on /industries (2026-12-02) and their wording lives in the
// scenario data file, so a claim use on that route may trace to either the page or the data.
const scenarioData = "src/app/pages/platformReferenceData.ts";

function expectedConsumer(route, sourceFile) {
  if (route === "/industries" && sourceFile === scenarioData) return scenarioData;
  if (route.startsWith("/resources/industrial-concepts/")) return "src/app/content/industrialConcepts.generated.ts";
  return routeConsumers.get(route);
}

function normalizedRenderedText(value) {
  return value
    .replace(/<[^>]+>/g, " ")
    .replaceAll("&apos;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&amp;", "&")
    .replace(/\s+/g, " ")
    .trim();
}

export function validateClaimUseTraceability({ root, claimId, use }) {
  const errors = [];
  const label = `${claimId} on ${use.route}`;
  const sourceFile = use.sourceFile?.trim();
  const wording = use.wording?.trim();
  const expected = expectedConsumer(use.route, sourceFile);

  if (!sourceFile) return [`${label} does not identify a rendered source consumer`];
  if (!expected) errors.push(`${label} has no registered rendered source consumer`);
  else if (sourceFile !== expected) errors.push(`${label} must use rendered source consumer ${expected}, not ${sourceFile}`);

  const appRoot = path.resolve(root, "src", "app");
  const sourcePath = path.resolve(root, sourceFile);
  if (sourcePath !== appRoot && !sourcePath.startsWith(`${appRoot}${path.sep}`)) {
    errors.push(`${label} source consumer must remain inside src/app`);
    return errors;
  }
  if (!fs.existsSync(sourcePath)) {
    errors.push(`${label} source consumer is missing: ${sourceFile}`);
    return errors;
  }
  if (!wording) return [...errors, `${label} has empty rendered wording`];

  const source = fs.readFileSync(sourcePath, "utf8");
  const exactMatch = source.includes(wording);
  const jsxTextMatch = normalizedRenderedText(source).includes(normalizedRenderedText(wording));
  if (!exactMatch && !jsxTextMatch) errors.push(`${label} wording does not exactly match its rendered source consumer ${sourceFile}`);
  return errors;
}
