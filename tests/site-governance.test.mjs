import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { productViews, productViewSets } from "../src/app/content/productViews.ts";
import { incidentChapters, incidentViews, incidentWalkthroughPath } from "../src/app/content/transformerIncident.ts";
import { otx, otxCanFrame, otxEmbedPrefix, otxViewPath } from "../src/app/content/otx.ts";
import { coolingReference, operatingScenarioList, operatingScenarios } from "../src/app/pages/platformReferenceData.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

test("municipal wastewater current-rate estimate is 06:40 and is labeled as arithmetic", () => {
  const level = operatingScenarios.wastewater.incident.find((item) => item.id === "ww_level").numericValue;
  const rate = operatingScenarios.wastewater.incident.find((item) => item.id === "ww_rate").numericValue;
  assert.equal(Math.round(((9 - level) / rate) * 60), 400);
  assert.match(operatingScenarios.wastewater.proofPosture.join(" "), /06:40 constant-rate level projection/i);
});

test("compressed-air calculations and disclosed deltas remain exact", () => {
  assert.equal(Math.round((355 / 1860) * 1000) / 10, 19.1);
  assert.equal(Math.round((241 / 1260) * 1000) / 10, 19.1);
  assert.equal(Math.round((104 - 88.6) * 10) / 10, 15.4);
  assert.equal(Math.round(((15.4 / 104) * 100) * 10) / 10, 14.8);
  assert.equal(Math.round((103 - 97.1) * 10) / 10, 5.9);
  assert.equal(Math.round(((5.9 / 103) * 100) * 10) / 10, 5.7);
  assert.match(operatingScenarios.air.recovery.join(" "), /−600 SCFM · −114 kW/);
  assert.match(operatingScenarios.air.proofPosture.join(" "), /measured-point deltas/i);
});

test("cold-storage superheat differences preserve Fahrenheit and kelvin representations", () => {
  assert.equal(Math.round((29.5 * 5 / 9) * 10) / 10, 16.4);
  assert.equal(Math.round((13 * 5 / 9) * 10) / 10, 7.2);
  assert.ok(operatingScenarios.refrigeration.incident.some((item) => item.value === "29.5°F / 16.4 K"));
  assert.ok(operatingScenarios.refrigeration.recovery.includes("Superheat · 13.0°F / 7.2 K"));
});

test("cooling work closure, stability completion, and recovery timestamps stay separate", () => {
  assert.deepEqual(coolingReference.timeline.slice(6, 9), [
    ["15:02:41", "Field work marked complete in SAP"],
    ["15:17:41", "Fifteen-minute measurement window completes"],
    ["15:17:42", "Recovery established when recovery criteria are met"],
  ]);
  assert.equal(coolingReference.identity.requiredStability, "15:00");
  assert.equal(coolingReference.identity.recurrenceWindow, "24 hours");
});

test("use cases live on the Industries tabs; every earlier use-case address redirects permanently and stays out of the sitemap", () => {
  const routes = read("src/app/routes.ts");
  const sitemap = read("public/sitemap.xml");
  // Directed 2026-12-02: the standalone use-case pages and the /use-cases index are retired.
  assert.doesNotMatch(routes, /use-cases\/:useCaseSlug|UseCasesPage|OperatingUseCasePage/);
  assert.ok(routes.includes(`{ path: "use-cases", loader: redirectTo("/industries", 301) }`));
  assert.doesNotMatch(sitemap, /lastmileinc\.ai\/use-cases/);
  assert.match(sitemap, /<loc>https:\/\/lastmileinc\.ai\/industries<\/loc>/);
  for (const page of ["OperatingUseCasePage", "UseCasesPage"]) assert.equal(fs.existsSync(path.join(root, "src/app/pages", `${page}.tsx`)), false);
  const explorer = read("src/app/components/makeover/IndustryExplorer.tsx");
  for (const scenario of operatingScenarioList) {
    const tab = scenario.route.replace("/industries#", "");
    assert.match(scenario.route, /^\/industries#[a-z-]+$/);
    assert.ok(explorer.includes(`{id: "${tab}"`), `${scenario.key} points at an industry tab that exists`);
    assert.ok(scenario.legacyRoutes.includes(`/use-cases/${scenario.slug}`), `${scenario.key} redirects its retired use-case page`);
    for (const legacyRoute of scenario.legacyRoutes) {
      assert.ok(routes.includes(`path: "${legacyRoute.slice(1)}"`));
      assert.ok(routes.includes(`redirectTo("${scenario.route}", 301)`));
      assert.ok(!sitemap.includes(`<loc>https://lastmileinc.ai${legacyRoute}</loc>`));
    }
  }
});

test("every use case uses the code-native governed process map and has no illustrative disclaimer", () => {
  const components = read("src/app/components/OperatingScenarioComponents.tsx");
  for (const stage of ["Evidence", "Understand", "Decide", "Coordinate", "Act", "Verify"]) assert.match(components, new RegExp(`name: "${stage}"`));
  assert.doesNotMatch(components, /<img|processMap\.src|condition-to-outcome\.png/i);
  for (const scenario of operatingScenarioList) {
    assert.equal(scenario.disclosure, "");
  }
});

test("homepage, platform, and infinit-signal use approved imagery and inventory while concepts hide governance enums", () => {
  const home = read("src/app/pages/HomePage.tsx");
  const platform = read("src/app/pages/PlatformPage.tsx");
  const infinitSignal = read("src/app/pages/InfinitSignalPage.tsx");
  const singularity = read("src/app/pages/SSOMPage.tsx");
  const infinitFlow = read("src/app/pages/InfinitFlowPage.tsx");
  const infinitControl = read("src/app/pages/InfinitControlPage.tsx");
  const howItWorks = read("src/app/pages/HowItWorksPage.tsx");
  const article = read("src/app/pages/IndustrialConceptArticlePage.tsx");
  const inventory = JSON.parse(read("content-source/image-inventory.json"));
  assert.match(home, /home-chuck-hero-(?:400|600|800|1086)\.(?:avif|webp)/);
  assert.match(home, /home-chuck-hero\.jpg/);
  assert.match(home, /width=\{1086\}[\s\S]*?height=\{1448\}[\s\S]*?loading="eager"[\s\S]*?fetchPriority="high"/);
  assert.match(home, /alt="Chuck wearing a blue hard hat and safety glasses on a factory floor\."/);
  assert.doesNotMatch(home, /image-caption/);
  assert.doesNotMatch(home, /<Screenshot\b/);
  assert.doesNotMatch(home, /robots="noindex,\s*nofollow"/);
  assert.doesNotMatch(home, /not a product screenshot|24\/7|response-time SLA/i);
  assert.match(home, /<ServiceTeaser/);
  // The non-breaking space keeps "Crew 2" on one line.
  assert.match(home, /See why Crew&nbsp;2 is the right call\./);
  assert.match(home, /<ProductViewFigure view=\{incidentViews\.recommendedAction\}/);
  assert.equal(home.match(/href=\{demoUrl\}/g)?.length, 2, "the demo button belongs to the hero and the closing section only");
  assert.match(home, /href=\{incidentWalkthroughPath\}/);
  assert.doesNotMatch(home, /productViews\.operationsOverview|productTourUrl/);
  assert.doesNotMatch(home, /platform-overview-illustration/);
  assert.doesNotMatch(platform, /platform-overview-illustration|How the four products work together/);
  // Directed 2026-12-02: the Platform hero is the operations overview in its flat-map presentation.
  assert.match(platform, /view=\{productViews\.platformHud\}/);
  for (const basename of ["platform-infinit-signal", "platform-singularity", "platform-infinit-flow", "platform-infinit-control"]) {
    assert.ok(platform.includes(basename), `PlatformPage missing ${basename}`);
  }
  assert.match(infinitSignal, /platform-infinit-signal/);
  assert.match(infinitSignal, /view=\{productViews\.signalOverview\}/);
  assert.doesNotMatch(infinitSignal, /ai-ready-handoff-v2|signal-handoff-web-v3/);
  assert.match(infinitSignal, /Make operational data dependable\./);
  assert.match(infinitSignal, /From incoming signals to meaningful context\./);
  assert.match(infinitSignal, /alt="Packaging-line cameras and sensors with graphics showing organized operating information\."/);
  assert.doesNotMatch(infinitSignal, /Step 1 of 4|COR-DC-04182|NBIRTH|DBIRTH|NDEATH|DDEATH|NodeId|SSOM-conformant CORs|Kubernetes|OpenShift/);
  // Directed 2026-12-02: the trend chart is the Singularity hero, and the product explorer
  // moved from /platform into the shared-context section. Infinit-Flow has no "Optional" badge.
  assert.doesNotMatch(singularity, /platform-singularity/);
  assert.match(singularity, /view=\{productViews\.trendChart\}[\s\S]*?priority/);
  assert.match(singularity, /<ProductViewExplorer\s+views=\{productViewSets\.platformTour\}/);
  assert.match(singularity, /From the whole operation to the individual asset\./);
  assert.doesNotMatch(platform, /ProductViewExplorer|platformTour|pf-tour|pf-optional-label|optional: true/);
  assert.match(platform, /<\/section>\s*<section className="pf-products" id="products"/, "the four products follow the hero");
  assert.doesNotMatch(singularity, /semantic-operating-record-v3/);
  assert.match(singularity, /Give your team the context they need\./);
  assert.match(singularity, /Different sources\. One connected understanding\./);
  assert.match(infinitFlow, /infinit-flow-control-room/);
  assert.match(infinitFlow, /view=\{incidentViews\.workflowCanvas\}/);
  assert.doesNotMatch(infinitFlow, /orchestration-routing|Verified recovery/i);
  assert.match(infinitFlow, /Keep work moving across people and systems\./);
  assert.match(infinitFlow, /You got workflows\?\s+We do workflows\./);
  assert.match(infinitFlow, /Automate within the rules of your operation\./);
  for (const label of ["Operating context", "Rules and approvals", "People and systems", "Progress and evidence"]) {
    assert.ok(infinitFlow.includes(label), `InfinitFlowPage missing ${label}`);
  }
  assert.match(infinitControl, /view=\{incidentViews\.controlOverview\}/);
  assert.ok(incidentViews.controlOverview.maxDisplayWidth <= 640, "the Infinit-Control hero image stays modest");
  assert.match(infinitControl, /view=\{incidentViews\.verifiedRepair\}/);
  assert.match(infinitControl, /href=\{incidentWalkthroughPath\}/);
  assert.doesNotMatch(infinitControl, /productViews\.(?:assetDetail|operationsOverviewMap)/);
  assert.doesNotMatch(infinitControl, /field-command-v2|mission-control-v2|control room/i);
  assert.match(infinitControl, /Know what needs action\. See what changed\./);
  assert.match(infinitControl, /The work is complete but, is the operation recovered\?/);
  assert.match(infinitControl, /Completed work is one milestone\. Operating evidence determines\s+whether recovery is established or further response is needed\./);
  // The three use-case introduction photographs went with the standalone pages (2026-12-02).
  // Plus the Cooling Loop B recovery view on Home and the flat-map operations overview on Platform (2026-12-02).
  // Plus the Last Mile OTX front door (2026-12-21): six industry pictures, three makers' logos and one company logo.
  assert.equal(inventory.activeAssets.length, 31);
  assert.equal(inventory.reservedAssets.length, 6);
  assert.match(howItWorks, /accountable-operations-loop-v3\.png/);
  assert.match(howItWorks, /Keep evidence, decisions, coordinated work, and verification\s+connected throughout the response\./);
  assert.match(howItWorks, /Completed work is one milestone\. Operating evidence determines\s+whether recovery is established or further response is needed\./);
  for (const stage of ["Evidence", "Understand", "Decide", "Coordinate", "Act", "Verify"]) {
    assert.match(howItWorks, new RegExp(`name:\\s*"${stage}"`));
  }
  const shot = read("src/app/components/makeover/ProductShot.tsx");
  assert.match(shot, /Screenshot Placeholder/);
  const ourService = read("src/app/pages/OurServicePage.tsx");
  const aboutPage = read("src/app/pages/AboutPage.tsx");
  const siteShell = read("src/app/components/makeover/SiteShell.tsx");
  assert.doesNotMatch(howItWorks, /<Screenshot\b/);
  assert.doesNotMatch(ourService, /<Screenshot\b/);
  assert.doesNotMatch(aboutPage, /industrial-orchestration-hero-v3\.png/);
  for (const cleanRoute of ["/how-it-works", "/industries", "/why-last-mile", "/our-service", "/about", "/demo", "/private-beta"]) {
    assert.ok(siteShell.includes(`"${cleanRoute}"`), `SiteShell routesWithoutReviewChrome missing ${cleanRoute}`);
  }
  for (const page of ["DemoPage", "PrivateBetaPage"]) {
    const content = read(`src/app/pages/${page}.tsx`);
    assert.match(content, /ContactLastMileForm/);
    assert.doesNotMatch(content, /href="https:\/\/preview\.lastmileinc\.ai\/(?:demo|private-beta)"/);
  }
  assert.doesNotMatch(home, /platform-core-blueprint|generic.*network.*hero/i);
  assert.doesNotMatch(article, /claimMaturity|reference_architecture|perspective\s*\//i);
});

test("industries: four tabs, each showing its use case on the page", () => {
  const explorer = read("src/app/components/makeover/IndustryExplorer.tsx");
  const pairs = [...explorer.matchAll(/\{id: "([a-z-]+)"[^\n]*scenario: "([a-z]+)"\}/g)].map((match) => [match[1], match[2]]);
  assert.deepEqual(pairs, [["manufacturing", "air"], ["data-centers", "cooling"], ["cold-storage", "refrigeration"], ["municipal-wastewater", "wastewater"]]);
  assert.match(explorer, /<OperatingUseCaseBody scenario=\{operatingScenarios\[item\.scenario\]\} \/>/);
  assert.doesNotMatch(explorer, /\/use-cases\//, "industry tabs no longer link out to a use-case page");
  // Every asterisk in the evidence table is explained by the footnote, which names each reference without linking to it.
  for (const scenario of operatingScenarioList) {
    assert.ok(scenario.incident.some((item) => item.reference.includes("*")), `${scenario.key} table has asterisked reference values`);
    assert.ok(scenario.referenceBasis.length > 0, `${scenario.key} needs a named reference for its footnote`);
  }
  const body = read("src/app/components/OperatingUseCaseBody.tsx");
  assert.match(body, /className="lm-use-case-footnote"/);
  assert.doesNotMatch(body, /href=|InlineLink|ExternalLink/, "the use case links nowhere: references are named in the footnote");
});

test("primary navigation includes keyboard, outside-click, escape, and mobile disclosure behavior", () => {
  const navigation = read("src/app/components/Navbar.tsx");
  assert.match(navigation, /aria-haspopup="menu"/);
  assert.match(navigation, /ArrowDown/);
  assert.match(navigation, /ArrowUp/);
  assert.match(navigation, /event\.key === "Escape"/);
  assert.match(navigation, /pointerdown/);
  assert.match(navigation, /MobileGroup/);
  for (const scenario of operatingScenarioList) assert.ok(navigation.includes(scenario.route));
});

test("withdrawn hubs, CSV downloads, and retired concept articles are removed from public routes and sitemap", () => {
  const routes = read("src/app/routes.ts");
  const sitemap = read("public/sitemap.xml");
  for (const withdrawn of [
    "/resources/architect-reference-center",
    "/resources/pmo-implementation-hub",
    "/resources/industrial-concepts/semantic-interoperability",
    "/resources/industrial-concepts/opc-ua",
    "/resources/industrial-concepts/digital-twins",
    "/resources/industrial-concepts/industry-5-0",
    "/resources/industrial-concepts/ot-cybersecurity",
    "/resources/industrial-concepts/data-spaces",
    "/resources/industrial-concepts/plug-and-produce",
    "/resources/industrial-concepts/autonomous-operations",
  ]) {
    assert.ok(!routes.includes(withdrawn.slice(1)), `routes.ts still includes withdrawn path ${withdrawn}`);
    assert.ok(!sitemap.includes(withdrawn), `sitemap.xml still includes withdrawn path ${withdrawn}`);
  }
  assert.equal(fs.existsSync(path.join(root, "public/downloads")), false);

  // Directed 2026-12-02: the Privacy and Terms pages are removed, with every link to them.
  for (const file of fs.readdirSync(path.join(root, "src"), { recursive: true }).filter((name) => /\.tsx?$/.test(name))) {
    assert.doesNotMatch(read(path.join("src", file)), /["'](?:\/)?(?:privacy|terms)["']/, `${file} still routes or links to a removed legal page`);
  }
  assert.doesNotMatch(sitemap, /lastmileinc\.ai\/(?:privacy|terms)</);
  assert.doesNotMatch(read("src/app/components/makeover/SiteShell.tsx"), /TAKE THE NEXT STEP/);
});

test("product screenshots: unpublished views ship nothing, team views stay cropped and labeled, and published files exist", () => {
  const publicDir = path.join(root, "public");
  const delivered = fs.readdirSync(path.join(publicDir, "images", "product-views"));

  // A view that is switched off must have no delivery file left in public/.
  for (const view of Object.values(productViews)) {
    if (!view.published) assert.ok(!delivered.some((file) => file.startsWith(view.id)), `${view.id} is unpublished and must not be served`);
  }
  assert.deepEqual(productViewSets.platformTour.map((view) => [view.id, view.label]), [["asset-detail", "Asset Detail"], ["equipment-trends", "Asset Trend"]]);
  assert.deepEqual(productViewSets.cloudOperations.map((view) => view.id), ["cloud-operations-site-context", "cloud-operations-connected-sites"]);

  // Directed 2026-12-01: no "example operating data" text anywhere on the site.
  // Team views are still named by their group label on /our-service.
  for (const file of fs.readdirSync(path.join(root, "src"), { recursive: true }).filter((name) => /\.(?:tsx?|css)$/.test(name))) {
    assert.doesNotMatch(read(path.join("src", file)), /example operating data/i, `${file} still carries the example-data text`);
  }

  for (const view of Object.values(productViews)) {
    assert.ok(view.alt.length > 40, `${view.id} needs descriptive alt text`);
    assert.equal(view.caption, undefined, `${view.id} should not carry a caption that lists what the dashboard shows`);
    const internal = view.id.startsWith("cloud-operations-");
    assert.equal(view.audience, internal ? "internal-team" : "customer");
    if (!view.published) continue;
    for (const image of [view.image, view.mobileImage].filter(Boolean)) {
      // Published images are crops below the application header. Team views also stop above
      // the administrative shortcut and shell bar (row 1692 of the capture).
      assert.ok(image.height < (internal ? 1692 : 1800), `${image.basePath} must not be a full capture`);
      assert.equal(image.widths.at(-1), image.width);
      for (const width of image.widths) {
        for (const extension of ["avif", "webp"]) assert.ok(fs.existsSync(path.join(publicDir, `${image.basePath}-${width}.${extension}`)), `${image.basePath} missing ${width}.${extension}`);
      }
      assert.ok(fs.existsSync(path.join(publicDir, `${image.basePath}.jpg`)), `${image.basePath} missing fallback`);
    }
  }
  // The three Platform tour crops share one proportion, so the image area is the same for every tab.
  const tourRatios = productViewSets.platformTour.map((view) => Math.round((view.image.width / view.image.height) * 100));
  assert.equal(new Set(tourRatios).size, 1);

  // Screenshots are plain figures: no enlarge control, lightbox, or zoom.
  const productViewsComponent = read("src/app/components/makeover/ProductViews.tsx");
  const productViewsStyles = read("src/styles/product-views.css");
  assert.doesNotMatch(productViewsComponent, /Enlarge|Dialog|Zoom|Maximize/);
  // The only button is a view selector.
  assert.equal(productViewsComponent.match(/<button/g)?.length, 1);
  assert.match(productViewsComponent, /<button[\s\S]*?role="tab"/);
  assert.doesNotMatch(productViewsStyles, /lm-shot-(?:enlarge|dialog|overlay)|cursor:\s*(?:pointer|zoom-in)|object-fit|box-shadow/);
  for (const page of ["HomePage", "PlatformPage", "HowItWorksPage", "InfinitFlowPage", "InfinitControlPage", "OurServicePage"]) {
    assert.doesNotMatch(read(`src/app/pages/${page}.tsx`), /Product screenshot|Enlarge/);
  }

  const ourService = read("src/app/pages/OurServicePage.tsx");
  assert.match(ourService, /Last Mile Cloud Operations team views/);
  assert.doesNotMatch(ourService, /24\/7|guaranteed response|response-time SLA/i);
  for (const page of ["HomePage", "PlatformPage", "InfinitControlPage", "OurServicePage"]) {
    assert.doesNotMatch(read(`src/app/pages/${page}.tsx`), /coming soon/i);
  }
});

test("transformer incident: all seven captures appear in the walkthrough as crops, with accurate and vendor-free text", () => {
  const publicDir = path.join(root, "public");
  const howItWorks = read("src/app/pages/HowItWorksPage.tsx");
  const incidentContent = read("src/app/content/transformerIncident.ts");

  // Four chapters: three with two selectable views, then the repair chart and its checks.
  assert.deepEqual(incidentChapters.map((chapter) => chapter.views.map((view) => view.source)), [["LC1", "LC2"], ["LC4", "LC3"], ["LC6", "LC5"]]);
  assert.match(howItWorks, /view=\{incidentViews\.verifiedRepair\}/);
  assert.match(howItWorks, /view=\{incidentViews\.validationChecks\}/);
  assert.equal(incidentViews.verifiedRepair.source, "LC7");
  assert.equal(incidentViews.validationChecks.source, "LC7");
  for (const chapter of incidentChapters) {
    for (const view of chapter.views) assert.ok(view.caption, `${view.id} needs its walkthrough caption`);
  }

  // Every crop is smaller than a full capture and has every delivery file.
  const images = Object.values(incidentViews).flatMap((view) => [view.image, view.mobileImage].filter(Boolean));
  for (const view of Object.values(incidentViews)) {
    assert.equal(view.audience, "customer");
    assert.ok(view.published);
    // One sentence on what the image demonstrates, not an inventory of its contents.
    assert.ok(view.alt.length > 40 && view.alt.length < 190, `${view.id} needs concise, descriptive alt text`);
  }
  assert.equal(incidentViews.verifiedRepair.alt, "After fan bank B returns to full output, T2’s hot-spot and top-oil temperatures fall below their warning levels.");
  for (const image of images) {
    assert.ok(image.width < 2880 && image.height < 1800, `${image.basePath} must be a crop, not a full capture`);
    assert.equal(image.widths.at(-1), image.width);
    for (const width of image.widths) {
      for (const extension of ["avif", "webp"]) assert.ok(fs.existsSync(path.join(publicDir, `${image.basePath}-${width}.${extension}`)), `${image.basePath} missing ${width}.${extension}`);
    }
    assert.ok(fs.existsSync(path.join(publicDir, `${image.basePath}.jpg`)), `${image.basePath} missing fallback`);
  }
  // Directed 2026-12-02: Home shows three views at one size in a gallery whose images open at full size,
  // and its flow designer image keeps the right-hand side of the capture. That one crop shows the
  // third-party ticket system's name inside the image; no other LC2 crop reaches that far right.
  const homePage = read("src/app/pages/HomePage.tsx");
  assert.match(homePage, /<ProductViewGallery items=\{endToEndViews\}/);
  assert.match(homePage, /view: incidentViews\.platformOverview[\s\S]*view: incidentViews\.workflowDesigner[\s\S]*view: productViews\.coolingRecovery/);
  const endToEnd = [incidentViews.platformOverview, incidentViews.workflowDesigner, productViews.coolingRecovery];
  assert.equal(new Set(endToEnd.map((view) => Math.round((view.image.width / view.image.height) * 100))).size, 1, "the three Home views share one proportion");
  const gallery = read("src/app/components/makeover/ProductViewGallery.tsx");
  assert.match(gallery, /<dialog/);
  assert.doesNotMatch(gallery.replace(/\/\*[\s\S]*?\*\//g, ""), />\s*(?:Click|Tap|Enlarge|Zoom|View)[^<]*</, "no visible prompt on the images");
  assert.match(read("src/styles/product-view-gallery.css"), /backdrop-filter:\s*blur/);
  // Directed 2026-12-02: every redesigned page has one rule between sections and reveals section content on scroll.
  const reviewStyles = read("src/styles/website-review.css");
  assert.match(reviewStyles, /#main>section\+section\{border-top:1px solid var\(--lm-steel\)\}/);
  assert.match(read("src/app/components/makeover/ReviewRoot.tsx"), /useSectionReveal\(sectionBlocks, pathname\)/);
  const revealHook = read("src/app/hooks/useSectionReveal.ts");
  assert.match(revealHook, /prefers-reduced-motion: reduce/, "no movement for readers who ask for reduced motion");
  assert.doesNotMatch(reviewStyles, /\.lm-reveal\{[^}]*opacity:\s*0/, "content is hidden only by the hook, never by this stylesheet alone");
  // The full captures name a third-party ticket system outside the cropped panels, so they stay out of public/.
  assert.ok(!fs.readdirSync(path.join(publicDir, "images", "product-views")).some((file) => /website-lc\d/i.test(file)));

  // Anchor, heading, and the one place the example is introduced.
  assert.equal(incidentWalkthroughPath, "/how-it-works#transformer-incident");
  assert.match(howItWorks, /id="transformer-incident"/);
  assert.match(howItWorks, /Follow a transformer incident from warning to verified repair\./);
  assert.doesNotMatch(howItWorks, /Product screens shown/);
  // Directed 2026-12-02: the cooling reference link and the closing call to action are removed from this page.
  assert.doesNotMatch(howItWorks, /\/use-cases\/data-center-cooling|ClosingCTA/);
  // Directed 2026-12-02: no "Connected Platform" strip or closing call to action on the product and platform pages.
  for (const page of ["InfinitSignalPage", "SSOMPage", "InfinitFlowPage", "InfinitControlPage", "PlatformPage"]) {
    assert.doesNotMatch(read(`src/app/pages/${page}.tsx`), /CONNECTED PLATFORM|closing-panel|pf-closing/, `${page} still has a closing section`);
  }
  assert.doesNotMatch(read("src/app/pages/InfinitFlowPage.tsx"), /Configured connections to your existing/);

  // The closed ticket and the remaining equipment status are both stated in page text.
  assert.match(howItWorks, /<dd>Closed<\/dd>/);
  assert.match(howItWorks, /<dd>Amber<\/dd>/);
  assert.match(howItWorks, /The cooling fault was resolved\. T2 remained amber because T1\s+was still out for maintenance and T2 was still carrying nearly\s+its full load\./);

  // Editorial accuracy across every page that tells part of the story.
  const pages = ["HomePage", "HowItWorksPage", "InfinitFlowPage", "InfinitControlPage"].map((page) => read(`src/app/pages/${page}.tsx`));
  for (const text of [incidentContent, ...pages]) {
    assert.doesNotMatch(text, /service\s*now/i, "third-party ticket-system branding must stay out of copy, captions, and alt text");
    assert.doesNotMatch(text, /Infinite[- ](?:Flow|Control|Signal)/, "use the approved product names");
    assert.doesNotMatch(text, /outage (?:was )?(?:prevented|avoided)|prevented an outage|lost power|blackout|saved \$|\bMST\b|\bCST\b/i);
  }
  assert.match(incidentContent, /18,400 customers served by feeders F1–F4/);
  assert.doesNotMatch(incidentContent.replace(/18,400 customers served by feeders F1–F4/g, ""), /18,400/);
  assert.match(howItWorks, /peaked\s+at 127\.7 °C\. The earlier projection if the fault continued was\s+128\.5 °C\./);
});

test("last mile otx: six industries and six makers, alphabetical, with no badge, no dead link, and every picture on file", () => {
  const page = read("src/app/pages/OTXPage.tsx");
  const routes = read("src/app/routes.ts");
  const shell = read("src/app/components/makeover/SiteShell.tsx");
  const sources = read("public/images/otx/SOURCES.md");
  const inventory = JSON.parse(read("content-source/image-inventory.json"));

  // The page is routed and lazy-loaded, sits outside the review chrome, and is not in the navigation or the sitemap.
  assert.ok(routes.includes(`{ path: "otx", lazy: lazyPage(() => import("./pages/OTXPage"), "OTXPage") }`));
  assert.ok(shell.includes(`"/otx",`), "the OTX page is shown without the design-review bar");
  assert.doesNotMatch(shell, /href="\/otx"/, "the OTX page is not linked from the header or footer");
  assert.doesNotMatch(read("public/sitemap.xml"), /lastmileinc\.ai\/otx/);
  assert.match(page, /canonicalPath="\/otx" robots="noindex, nofollow"/);

  assert.equal(otx.title, "Last Mile OTX");
  assert.equal(otx.expansion, "Operating Technology Exchange");
  assert.equal(otx.introduction, "Machine data from the plant floor, in one standard model. Browse by industry or by equipment maker.");
  assert.equal(otx.trademarkNote, "All product names, logos and brands are the property of their respective owners.");
  assert.equal(otx.companiesTitle, "Companies");
  assert.equal(otx.industriesTitle, "Industries");

  // Hero (2026-12-21): no logo panel. The picture frame is rendered only when the content file names a picture.
  assert.doesNotMatch(page, /last-mile-logo|otx-hero-logo/);
  assert.match(page, /\{otx\.heroImage && \(\s*<div className="otx-hero-picture">\s*<img src=\{otx\.heroImage\} alt=\{otx\.heroImageAlt\}/);
  if (otx.heroImage) {
    assert.match(otx.heroImage, /^\/images\/otx\/[a-z0-9-]+\.(?:svg|jpg|png|webp|avif)$/);
    assert.ok(fs.existsSync(path.join(root, "public", otx.heroImage)), `${otx.heroImage} is missing`);
    assert.ok(otx.heroImageAlt.length > 5, "the hero picture needs alt text");
    assert.ok(sources.includes(`\`${path.basename(otx.heroImage)}\``), "the hero picture has no entry in SOURCES.md");
  } else {
    assert.equal(otx.heroImageAlt, "", "no hero picture, so no alt text");
  }
  assert.equal(otx.oemsTitle, "OEMs");

  assert.deepEqual(otx.industries.map((card) => card.name), ["Automotive", "Brewing", "Chemicals", "Dairy", "Pharmaceuticals", "Water and Wastewater"]);
  assert.deepEqual(otx.oems.map((card) => card.name), ["Alfa Laval", "GEA", "KHS", "Krones", "Sidel", "SMI"]);
  // Companies (2026-12-21): a row of its own above Industries, directly beneath the hero.
  assert.deepEqual(otx.companies.map((card) => card.name), ["Larkhollow"]);
  assert.match(page, /<CardRow id="otx-companies"[^>]*\/>\s*<CardRow id="otx-industries"[^>]*\/>\s*<CardRow id="otx-oems"[^>]*\/>/);
  assert.match(page, /if \(!cards\.length\) return null;/, "a row with no cards is not shown");
  const cards = [...otx.companies, ...otx.industries, ...otx.oems];
  for (const row of [otx.companies, otx.industries, otx.oems]) {
    const names = row.map((card) => card.name);
    assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" })), "each row stays in alphabetical order");
  }

  // A card is a link only when it has a real destination. Nothing points at "#".
  for (const card of cards) {
    if (card.link) assert.match(card.link, /^https:\/\/metabase\.lastmileinc\.ai\/dashboard\/\d+$/, `${card.name} opens a data page`);
    else assert.equal(card.link, "", `${card.name} has no destination and is not a link`);
  }
  assert.deepEqual(
    Object.fromEntries(cards.filter((card) => card.link).map((card) => [card.name, Number(card.link.split("/").pop())])),
    { Larkhollow: 41, Brewing: 34, "Alfa Laval": 118, GEA: 117, KHS: 73, Krones: 83, Sidel: 93, SMI: 103 },
  );
  assert.match(page, /\) : card\.link \? \(\s*<a className="otx-card otx-card--link" href=\{card\.link\} target="_blank" rel="noopener noreferrer">/);
  assert.match(page, /<div className="otx-card">\{content\}<\/div>/, "a card without a destination is a plain card");
  assert.doesNotMatch(page, /href="#"|href=\{?["']#/);

  // Pages shown inside the site (2026-12-21): a card with a public Metabase link opens /otx/<name>, which shows
  // that link in a frame under the site header. Only public links of the Last Mile Metabase are ever framed.
  const view = read("src/app/pages/OTXViewPage.tsx");
  assert.ok(routes.includes(`{ path: "otx/:viewSlug", lazy: lazyPage(() => import("./pages/OTXViewPage"), "OTXViewPage") }`));
  assert.ok(shell.includes(`pathname.startsWith("/otx/")`), "the framed pages are shown without the design-review bar");
  assert.equal(otxEmbedPrefix, "https://metabase.lastmileinc.ai/public/dashboard/");
  assert.match(page, /\{otxCanFrame\(card\) \? \(\s*<Link className="otx-card otx-card--link" to=\{otxViewPath\(card\)\}>/);
  for (const card of cards) {
    assert.match(otxViewPath(card), /^\/otx\/[a-z0-9]+(?:-[a-z0-9]+)*$/);
    if (card.embed) {
      assert.match(card.embed, /^https:\/\/metabase\.lastmileinc\.ai\/public\/dashboard\/[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/, `${card.name} frames a public link`);
      assert.ok(otxCanFrame(card));
      assert.ok(card.link, `${card.name} keeps its ordinary address beside the public link`);
    } else {
      assert.equal(otxCanFrame(card), false);
    }
  }
  assert.equal(new Set(cards.map(otxViewPath)).size, cards.length, "every card has its own in-site address");
  const framed = cards.filter((card) => card.embed).map((card) => card.embed);
  assert.equal(new Set(framed).size, framed.length, "no public link is used twice");
  for (const address of ["https://metabase.lastmileinc.ai/dashboard/73", "https://example.com/public/dashboard/x", otxEmbedPrefix, ""]) {
    assert.equal(otxCanFrame({ ...cards[0], embed: address }), false, `${address || "an empty address"} is never framed`);
  }
  assert.match(view, /if \(!card \|\| !otxCanFrame\(card\)\) return <Navigate to="\/otx" replace \/>;/);
  assert.match(view, /<iframe ref=\{frame\} src=\{address\} title=/);
  assert.match(view, /event\.origin !== origin \|\| event\.source !== frame\.current\?\.contentWindow/, "height messages are read only from the framed window at the Metabase address");
  assert.doesNotMatch(view, /<script|\.js["'`]|innerHTML|eval\(/, "the frame page loads no outside script");
  assert.match(view, /<h1 className="otx-view-heading">\{card\.name\}<\/h1>/, "the framed page keeps a heading for screen readers");
  assert.match(view, /canonicalPath=\{otxViewPath\(card\)\} robots="noindex, nofollow"/);

  // No badge or status label, and no internal working name, anywhere in the pages, their content, or their styles.
  const published = [page, view, read("src/app/content/otx.ts"), read("src/styles/otx-page.css"), sources].join("\n");
  assert.doesNotMatch(published, /\b(?:live|planned|coming soon|beta|badge|status)\b/i);
  assert.doesNotMatch(published, /singularity/i);

  // The narrative slot is empty and renders nothing until it is filled.
  assert.equal(otx.narrative, "");
  assert.match(page, /const narrative = otx\.narrative\.split\(.*\.filter\(Boolean\);/, "empty paragraphs are dropped, so an empty slot renders nothing");

  // Every picture named by a card exists in every delivered size, has alt text, and is recorded with its source.
  const delivered = new Set(inventory.activeAssets.flatMap((asset) => asset.deliveryFiles));
  for (const card of cards.filter((item) => item.image)) {
    assert.match(card.image, /^\/images\/otx\/(?:company|industry|oem)-[a-z-]+\.(?:jpg|png)$/);
    assert.ok(card.alt.length > 5, `${card.name} picture needs alt text`);
    const base = card.image.replace(/\.[a-z]+$/, "");
    const files = [card.image, ...card.imageWidths.flatMap((width) => [`${base}-${width}.avif`, `${base}-${width}.webp`])];
    for (const file of files) {
      assert.ok(fs.existsSync(path.join(root, "public", file)), `${file} is missing`);
      assert.ok(delivered.has(`public${file}`), `${file} is not in the image inventory`);
    }
    assert.ok(sources.includes(`\`${path.basename(card.image)}\``), `${card.image} has no entry in SOURCES.md`);
  }
  for (const card of cards.filter((item) => !item.image)) assert.equal(card.alt, "", `${card.name} has no picture, so no alt text`);

  // Makers with a logo on file; the others show their name in the site's type.
  assert.deepEqual(otx.oems.filter((card) => card.image).map((card) => card.name), ["Alfa Laval", "GEA", "Krones"]);

  // Approved tokens only: no hard-coded colour in the page styles.
  assert.doesNotMatch(read("src/styles/otx-page.css"), /#[0-9a-f]{3,8}\b|rgba?\(/i);
});
