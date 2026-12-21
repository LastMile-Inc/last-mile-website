import type { ComponentType } from "react";
import { createBrowserRouter, redirect } from "react-router";
import { Root } from "./components/Root";
import { ReviewRoot } from "./components/makeover/ReviewRoot";
import { RouteLoading } from "./components/RouteLoading";

function lazyPage<T extends Record<string, unknown>>(
  loader: () => Promise<T>,
  exportName: keyof T,
) {
  return async () => {
    const module = await loader();
    const Component = module[exportName];

    if (typeof Component !== "function") {
      throw new Error(`Route export "${String(exportName)}" is not a component.`);
    }

    return { Component: Component as ComponentType };
  };
}

function redirectTo(path: string, status = 302) {
  return () => redirect(path, status);
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: ReviewRoot,
    HydrateFallback: RouteLoading,
    children: [
      { index: true, lazy: lazyPage(() => import("./pages/HomePage"), "HomePage") },
      { path: "how-it-works", lazy: lazyPage(() => import("./pages/HowItWorksPage"), "HowItWorksPage") },
      { path: "industries", lazy: lazyPage(() => import("./pages/IndustriesPage"), "IndustriesPage") },
      { path: "why-last-mile", lazy: lazyPage(() => import("./pages/WhyLastMilePage"), "WhyLastMilePage") },
      { path: "our-service", lazy: lazyPage(() => import("./pages/OurServicePage"), "OurServicePage") },
      { path: "about", lazy: lazyPage(() => import("./pages/AboutPage"), "AboutPage") },
      { path: "demo", lazy: lazyPage(() => import("./pages/DemoPage"), "DemoPage") },
      { path: "private-beta", lazy: lazyPage(() => import("./pages/PrivateBetaPage"), "PrivateBetaPage") },
      { path: "platform", lazy: lazyPage(() => import("./pages/PlatformPage"), "PlatformPage") },
      { path: "infinit-signal", lazy: lazyPage(() => import("./pages/InfinitSignalPage"), "InfinitSignalPage") },
      { path: "products/infinit-signal", loader: redirectTo("/infinit-signal", 301) },
      { path: "singularity", lazy: lazyPage(() => import("./pages/SSOMPage"), "SSOMPage") },
      { path: "ssom", loader: redirectTo("/singularity") },
      { path: "infinit-flow", lazy: lazyPage(() => import("./pages/InfinitFlowPage"), "InfinitFlowPage") },
      { path: "infinit-control", lazy: lazyPage(() => import("./pages/InfinitControlPage"), "InfinitControlPage") },
      // Last Mile OTX front door. It is not in the navigation; its content is in content/otx.ts.
      { path: "otx", lazy: lazyPage(() => import("./pages/OTXPage"), "OTXPage") },
      // One industry or maker page shown inside the site in a frame (a card with a public link in content/otx.ts).
      { path: "otx/:viewSlug", lazy: lazyPage(() => import("./pages/OTXViewPage"), "OTXViewPage") },
    ],
  },

  {
    path: "/",
    Component: Root,
    HydrateFallback: RouteLoading,
    children: [
      // The use cases are shown on the Industries page (2026-12-02). Every earlier use-case address
      // redirects permanently to its industry tab; the use-case index redirects to the page.
      { path: "use-cases", loader: redirectTo("/industries", 301) },
      { path: "use-cases/data-center-cooling", loader: redirectTo("/industries#data-centers", 301) },
      { path: "use-cases/data-centers", loader: redirectTo("/industries#data-centers", 301) },
      { path: "data-center-cooling", loader: redirectTo("/industries#data-centers", 301) },
      { path: "use-cases/manufacturing-compressed-air", loader: redirectTo("/industries#manufacturing", 301) },
      { path: "use-cases/manufacturing", loader: redirectTo("/industries#manufacturing", 301) },
      { path: "use-cases/compressed-air-header", loader: redirectTo("/industries#manufacturing", 301) },
      { path: "use-cases/cold-storage-refrigeration", loader: redirectTo("/industries#cold-storage", 301) },
      { path: "use-cases/cold-storage", loader: redirectTo("/industries#cold-storage", 301) },
      { path: "use-cases/cold-storage-evaporator", loader: redirectTo("/industries#cold-storage", 301) },
      { path: "use-cases/municipal-wastewater", loader: redirectTo("/industries#municipal-wastewater", 301) },
      { path: "use-cases/wastewater-lift-station", loader: redirectTo("/industries#municipal-wastewater", 301) },
      { path: "solutions", loader: redirectTo("/platform") },
      { path: "ecosystem", lazy: lazyPage(() => import("./pages/EcosystemPage"), "EcosystemPage") },
      { path: "integrations", loader: redirectTo("/ecosystem") },
      { path: "integrations/:vendorSlug/:productSlug", loader: redirectTo("/ecosystem") },
      { path: "company", loader: redirectTo("/about") },
      { path: "company/newsroom", lazy: lazyPage(() => import("./pages/NewsroomPage"), "NewsroomPage") },
      { path: "resources", lazy: lazyPage(() => import("./pages/ResourcesPage"), "ResourcesPage") },
      { path: "resources/industrial-concepts", lazy: lazyPage(() => import("./pages/IndustrialConceptsPage"), "IndustrialConceptsPage") },
      { path: "resources/industrial-concepts/:conceptSlug", lazy: lazyPage(() => import("./pages/IndustrialConceptArticlePage"), "IndustrialConceptArticlePage") },
      {
        path: "company/newsroom/:slug",
        lazy: lazyPage(() => import("./pages/PressReleaseDetailPage"), "PressReleaseDetailPage"),
      },
      { path: "careers", loader: redirectTo("/about") },
      { path: "contact", lazy: lazyPage(() => import("./pages/ContactPage"), "ContactPage") },
      { path: "design-partner", loader: redirectTo("/contact?intent=operation", 301) },
      { path: "signal-to-action", lazy: lazyPage(() => import("./pages/Signal2ActionPage"), "Signal2ActionPage") },
      { path: "signal-2-action", loader: redirectTo("/signal-to-action") },
      { path: "*", lazy: lazyPage(() => import("./pages/NotFound"), "NotFound") },
    ],
  },
]);
