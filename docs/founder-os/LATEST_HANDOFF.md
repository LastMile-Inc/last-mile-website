# Latest handoff

Updated: 2026-12-21

## Last Mile OTX front door (2026-12-21, review branch `otx-front-door`)

New page `/otx` (`src/app/pages/OTXPage.tsx`, `src/styles/otx-page.css`), lazy-loaded in the current shell and added to the shell's list of pages shown without the design-review bar. All content is in `src/app/content/otx.ts`: change a name, picture, alt text or link there. A card with an empty `link` is a plain card, not a link; a card with an empty `image` shows a panel with its name; the empty `narrative` slot renders nothing. The hero has no logo panel: `heroImage` and `heroImageAlt` set a picture beside the title in a 3:2 frame (make it 1200 x 800, save it in `public/images/otx/`, for example as `hero.svg`, and set `heroImage` to its path), and while `heroImage` is empty the title block stands alone. The filled frame was checked with a temporary test picture at 1440, 1100 and 390 pixels wide; no hero picture is committed; the Founder will supply his own later. A card with a public Metabase link in its `embed` field opens `/otx/<name>` (`src/app/pages/OTXViewPage.tsx`), which shows that link in a frame under the site header; the frame follows the height the framed page reports (the iFrame Resizer 4 messages Metabase's frame code speaks, handled in the page itself with no outside script), and it re-measures when the window changes width. A shorter tab leaves white space inside the frame, because the framed page never reports less than the frame's current height. Only addresses beginning `https://metabase.lastmileinc.ai/public/dashboard/` are framed. Brewing, KHS, Krones, Sidel and SMI have public links, so all five linked cards open inside the site. `shared-chrome.css` (both shells, so every page): above 1020 pixels wide the footer's logo block is a 450-pixel column at the left and the copyright line is centred in a column of the same width, so both are centred 225 pixels in from the content's left edge. Pictures and logos are in `public/images/otx/`, written by `scripts/prepare-otx-images.py` (Pillow 11.3 or later) from `assets/originals/`; each file's source and licence is in `public/images/otx/SOURCES.md`, which also lists the file name to use for each card that has no picture yet. The image inventory has five more active assets and the test count follows it. The page is not in the navigation, footer or sitemap and is `noindex, nofollow`. Checked in a browser at 1440 and 390 pixels wide, and measured from 320 to 1440: six cards in one row from 1100 pixels, three from 700, two below that, with no sideways scroll. Not merged; nothing was deployed. Open points are listed in the 2026-12-21 decision and in `content-source/pages/otx.md`.

## Industries layout trial (2026-12-02, eleventh change on the same branch)

`/industries` has a fourth tab, `Municipal wastewater`. Under Manufacturing, the compressed-air use case is now shown on the page beneath the introduction instead of being linked; the other three tabs still link out, pending approval of the layout. The four use-case sections moved into `src/app/components/OperatingUseCaseBody.tsx`, used by both the use-case page and `IndustryExplorer.tsx` (set `inlineScenario` on an industry to show its use case on the page). Three unused fields (`warning`, `response`, `evidence`) were dropped from the industry data. Checked in a browser at 1440 and 390; the use-case page itself was not re-checked visually. On a phone the inline use case is about 6,400 pixels tall and its evidence table scrolls sideways inside its own frame.

## Industries layout trial, second pass (2026-12-02, twelfth change on the same branch)

Compact `What’s at stake` panel on all four tabs; Accountable Operations Loop image in part 3 of the inline use case; stage number and title on one line; section text at full width; the concept-article link and reference source hidden on this page; the Manufacturing question block and the page's closing section removed. `OperatingUseCaseBody` takes an `embedded` flag for the Industries presentation, so the standalone use-case pages are unchanged. `scripts/prepare-loop-image.py` writes the two smaller loop images. Checked in a browser at 1440 only.

## Type and chrome consistency (2026-12-02, twenty-second change on the same branch)

`website-review.css`: one `#main :is(...)` rule sets every hero lead class to 18px/1.6 in `--lm-copy`; `.page-intro--home-title` (PageIntro `homeTitle` prop, used on `/why-last-mile`) copies the Home heading size and two-line treatment; `.service-teaser h2` and `.service-hero h1` are grey with their blue span. `shared-chrome.css` (both shells): wordmark colour and tracking via `.brand.brand > span`, the footer's `.footer-brand` / `.brand-stacked` logo block, tighter footer links, and `.service-motto`. `PlatformPage.tsx` lost the three card links. Checked `/why-last-mile` at 1440 and 390 pixels wide; other pages were not re-checked individually after the hero-text rule.

## Platform hero image (2026-12-02, twenty-first change on the same branch)

`PlatformPage.tsx` hero now uses `productViews.platformHud` (`platform-hud-overview`, 838×586 from a 1024×640 attachment saved at `assets/originals/2026-12-product-screenshots/operations-overview-hud.jpg`). `incidentViews.platformOverview` remains in use on Home. A full-resolution capture is still wanted for this and for `cooling-validated-recovery`.

## Section rules and scroll reveal (2026-12-02, twentieth change on the same branch)

`website-review.css`: `body.lm-makeover #main>section` removes every section's top and bottom border and `#main>section+section` adds one steel rule; the id is there to outrank page stylesheets, whose own section borders are now inert. `src/app/hooks/useSectionReveal.ts` (called in `ReviewRoot` with the pathname) adds the shared `.lm-reveal` class to the direct children of every section after the first that start below the window, and shows each when its top reaches the window; it waits for lazily loaded pages with a MutationObserver. Checked on eleven of the thirteen pages at 1440 pixels wide (Demo and Private beta had not finished loading when sampled).

## Home end-to-end view: gallery and modal (2026-12-02, nineteenth change on the same branch)

The three images now render through `ProductViewGallery` (`src/app/components/makeover/ProductViewGallery.tsx`, styles in `src/styles/product-view-gallery.css`): equal-size buttons that open a native `<dialog>` with the full-resolution image over a blurred backdrop; Escape, the close button, or any click closes it. The second image is `incidentViews.workflowDesigner` (whole LC2 content area), which by direction shows the third-party ticket system's name inside the image. This supersedes the `endToEndViews` description in the entry below.

## Home end-to-end view section (2026-12-02, eighteenth change on the same branch)

`HomePage.tsx` has a new `.home-views` section after the hero (`endToEndViews`: `incidentViews.platformOverview`, `incidentViews.workflowCanvas`, `productViews.coolingRecovery`), and the industries section now precedes Inside Last Mile. Styles are in `website-review.css` under `.lm-home`: each figure's flex share is its image proportion, so the three are the same height; they stack at 900 pixels and below. New asset `cooling-validated-recovery` comes from a 1024×640 attachment saved at `assets/originals/2026-12-product-screenshots/cooling-loop-b-validated-recovery.jpg` (its crop box is in that file's pixels). `ServiceTeaser` copy changed and its items are tighter on Home. Open points: a full-resolution cooling capture, SAP named in that view, and the unregistered vendor comparison in the service copy.

## Home hero headline and portrait (2026-12-02, seventeenth change on the same branch)

Headline is now `The platform industry` / `has been waiting for.`. In `website-review.css` (scoped to `.lm-home`): the heading size is derived from the viewport so each line fits; from 581 pixels up the copy column is `fit-content(60%)` and the portrait card is absolutely positioned and centred in the second column at 100% of the row height, so the copy sets the height. The pale frame on `.hero-visual` is removed.

## Explorer moved to Singularity (2026-12-02, sixteenth change on the same branch)

`/platform`: explorer section and the Infinit-Flow `Optional` label removed; the four products follow the hero. `/singularity`: hero uses `productViews.trendChart`; the explorer (`productViewSets.platformTour`) renders inside `.singularity-record-figure` with styles `.singularity-tour*` in `singularity-page.css`. `CLM-CTRL-004` use and allowed routes, image inventory placements, and tests updated. The page now shows two similar trend charts (hero, and the explorer's Asset Trend tab). Unused `.singularity-hero-figure`/`-media` rules remain in the stylesheet.

## Home hero and Industries polish (2026-12-02, fifteenth change on the same branch)

Home: eyebrow now `PLATFORM FOR INDUSTRIAL OPERATIONS`; heading on two lines (ink, then blue) with a fluid size scoped to `.lm-home` in `website-review.css`; `Municipal wastewater` added as the fourth industry tab. Industries: loop labels are positioned as percentages of the artwork in `supporting-pages.css` (no numbers), stage-card numbers are 18px like the titles, and the fit band is compact. Checked in a browser at 1440, 1210, 1040, and 390 pixels wide.

## Use-case pages retired (2026-12-02, fourteenth change on the same branch)

The standalone use-case pages and the `/use-cases` index are gone; every earlier address redirects permanently to `/industries` or the matching tab, and the sitemap lists none of them. Links across the site point at the tabs. `OperatingUseCaseBody` is now a single presentation with no `embedded` flag. The validator, claim traceability, claims and concept maps, use-case contracts, tests, and image inventory were updated to the new model (see the decision log). The inventory file was rewritten by a JSON tool, so its diff is large but only three entries moved. The page contract `content-source/pages/supporting-review.md` still describes the earlier `/industries` (three industries linking to use cases); the decision log is current. Checked in a browser: the four old addresses redirect to the right tab.

## Industries consolidation (2026-12-02, thirteenth change on the same branch)

All four Industries tabs show their use case on the page; question blocks and links to the use-case pages are gone. The loop image has its six stage names around it and no box (on-light copies from `scripts/prepare-loop-image.py`, blended with `mix-blend-mode: multiply`). Each evidence table has a footnote naming its reference. The standalone `/use-cases/*` pages still exist and are now redundant; retiring them is an open decision (see the decision log for what it touches). Checked in a browser at 1440 only.

## Footer and legal pages (2026-12-02, tenth change on the same branch)

The footer's `TAKE THE NEXT STEP` column is removed. `/privacy` and `/terms` are removed (routes, page file, sitemap entries), and the inquiry form no longer says `By submitting, you agree to our Privacy Policy and Terms.` Open point for the founder: the site collects contact details and now publishes no privacy policy or terms (see the decision log). `public/sitemap.xml` is committed with this change; it also carries regenerated dates.

## Closing sections removed (2026-12-02, ninth change on the same branch)

- The four product pages no longer have the `CONNECTED PLATFORM` cards or the closing call-to-action panel. `/platform` no longer has its closing call to action.
- `/infinit-flow` no longer shows the note about configured connections and completed work not establishing recovery.
- `/how-it-works` no longer has the `Explore cooling reference` link or the closing `LET’S GO THE LAST MILE` section.
- Statements in the sections below that these were kept are superseded. The styles for the removed sections remain in the page stylesheets unused. The page contracts under `content-source/pages/` still describe the removed sections in places; the decision log entry for 2026-12-02 is the current record.
- `npm run validate` passes. Each of the six pages was loaded in a browser to confirm it renders and the removed sections are absent; layout was not reviewed visually.

## Infinit-Flow and Singularity images (2026-12-01, eighth change on the same branch)

- **`/infinit-flow`**: the LC2 flow designer canvas (inputs, assets, rules, legend) replaces the routing concept illustration; caption, note, and the four columns stay beneath it. It is a crop, not the whole capture, because the `Act And Tell` column and the execution trace name a third-party ticket system. The earlier side-by-side crop is gone.
- **`/singularity`**: the supplied Trend Chart image replaces the concept illustration; the caption and three cards stay beneath it. **Open point:** the source is marked `MOCKUP`; the crop stops just above that label. The founder should confirm before public release.
- The old illustrations' overlay styles remain in the page stylesheets unused, and their image files remain in `public/images/platform/` unreferenced.
- Checked in a browser at 1440 and 390.

## Infinit-Control hero (2026-12-01, seventh change on the same branch)

The `/infinit-control` hero image is now the whole LC5 Control Overview (content area only), up to 640 pixels wide beside the opening copy; on phones it is the decision list through the Priority column. This supersedes the hero description in the sections below. Checked in a browser at 1440 and 390.

## Infinit-Signal product view (2026-12-01, sixth change on the same branch)

On `/infinit-signal`, the Signal Overview product capture replaces the concept illustration under `From incoming signals to meaningful context.`; the three columns of text stay beneath it. The labels that sat over the old illustration are gone. The capture's Pipeline Custody panel reads `Infinite Signal` (open point). The overlay styles for the old illustration remain in `infinit-signal-page.css` unused, and its image files remain in `public/images/platform/` unreferenced. Checked in a browser at 1440 and 390.

## Platform page changes (2026-12-01, fifth change on the same branch)

On `/platform`: the hero is two columns with the LC1 operations overview on the right (content area only, no navigation rail or application header; the globe with the T2 callout at 900 pixels and below). The tour has two selectors, `Asset Detail` and `Asset Trend`; the `Operations overview` tab is gone and `Ops.png` is unpublished. The collapsed `How the four products work together` section and its illustration are removed. `Your systems. Your standards.` stays on one line in its heading. Statements about the Platform tour and the illustration in the sections below are superseded. Checked in a browser at 1440 and 390.

## Walkthrough text width (2026-12-01, fourth change on the same branch)

On `/how-it-works`, text under each transformer image now runs the full width of that image. Captions match their image's width, including the two narrower crops. In chapter 4 the repair paragraph and the outcome record span the chart instead of sitting in two half-width columns, and the closing sentence fills its column beside the Validation Checks crop. Checked at 1440 only.

## Example-data lines removed (2026-12-01, third change on the same branch)

Every "example operating data" line is removed from the site: under product images on `/`, `/platform`, `/infinit-flow`, and `/infinit-control`; the team-view line on `/our-service` (the group label above the views stays); and the walkthrough's source line on `/how-it-works`. Statements about a disclosure line in the two sections below are superseded. Open point for the founder before public release: the pages no longer say the screens show example data (see the decision log).

## Product screenshot polish (2026-12-01, second change on the same branch)

Same branch, `cursor/transformer-incident-walkthrough`. Not merged. Nothing was deployed. Review at `preview.lastmileinc.ai`. Where this section and the walkthrough section below disagree about screenshot presentation, this section is current.

- **Removed everywhere**: the `Enlarge screenshot` control and its dialog; the `Product screenshot ·` prefix; the two Cloud Operations captions.
- **Disclosure**: `Example operating data.` once per example or tour (`/`, `/platform` tour, `/infinit-flow`, the two `/infinit-control` images); the walkthrough’s introductory line only on `/how-it-works`; the team-view line once on `/our-service`.
- **`/platform#product-tour`**: three tabs unchanged. Each image is the capture’s content area without the application header, up to 1120 pixels wide, all at one proportion, so nothing moves when the tab changes. At 900 pixels and below: the selected site on the globe, the Active Conditions panel, the chart panel.
- **`/how-it-works`**: chapter 4 shows the recovery chart across the chapter width, then the paragraph and outcome record, then the Validation Checks crop beside `Closed` / `Amber` and the closing sentence. On a phone the chart has the full content row with the result directly beneath; the Validation Checks crop is not shown there. Chapters 1 to 3 keep one height when the view changes.
- **`/infinit-control`**: hero crop stops after the Priority column at 900 pixels and below. **`/infinit-flow`** and **`/`**: placement unchanged; control and label removed.
- **`/our-service`**: the two team views are cropped below the application header and have phone crops (Site Footprint panel, top of the Open Issues list).
- **Shared implementation**: `ProductViews.tsx` is now a plain figure plus the selector group; `product-views.css` has no dialog, shadow, or pointer styles; `scripts/prepare-product-screenshots.py` holds every crop rectangle in one list and takes an optional basename prefix (`python3 scripts/prepare-product-screenshots.py transformer-`).
- **Checks**: `npm run validate` passes (18 tests). In a browser at 390, 768, and 1440 pixels on `/`, `/platform`, `/how-it-works`, `/infinit-flow`, and `/infinit-control`: no enlarge controls or dialogs, no horizontal overflow, every selected image loaded, and the explorer height identical across tabs. Tabs were operated by keyboard on `/platform` (arrow keys, Enter) and by click events elsewhere. `/our-service` was checked at 1440 only.
- **Below the phone legibility target (about 9 CSS pixels for interface text)**: Platform Equipment trends chart (about 5.5), LC7 recovery chart and LC4 trend chart (about 7), LC3 Selected Ticket (about 7), LC5 decision list in the walkthrough (about 8). The supplied captures have no narrower crop that keeps their time axis or columns.
- **Left behind**: a temporary checkout of the previous commit at `/tmp/lm-before`, used for before captures. Remove it with `git worktree remove /tmp/lm-before`.

## Transformer incident walkthrough (2026-12-01)

Branch `cursor/transformer-incident-walkthrough`, based on `main` after PR #22. Not merged. Nothing was deployed by this work. Review at `preview.lastmileinc.ai` (the existing tunnel to Vite on port 5173, serving this checkout).

- **`/`**: `Inside Last Mile` is now two columns: `See why Crew 2 is the right call.`, the supplied paragraph, and the single link `Follow the transformer incident` -> `/how-it-works#transformer-incident` on the left; the LC6 Recommended Action panel at 600 CSS pixels on the right, with a tighter crop on phones. The operations overview figure, its caption, its Enlarge control, and the two earlier links are gone from Home. Hero, industries, service, and closing sections are unchanged.
- **`/how-it-works`**: the cooling-pump walkthrough is replaced at the same position by `#transformer-incident` (`INSIDE THE PLATFORM` / `Follow a transformer incident from warning to verified repair.`): four chapters. Chapters 1 to 3 each show one image with two labeled selectors (LC1/LC2, LC4/LC3, LC6/LC5). Chapter 4 shows the LC7 Temperatures chart with the LC7 Validation Checks panel, the repair paragraph, a four-line outcome record, `Ticket INC0012107: Closed` and `Transformer T2: Amber`, and the closing sentence, all without opening anything. One `Explore cooling reference` link to `/use-cases/data-center-cooling` remains after the walkthrough. The page introduction, the Accountable Operations ring, and the closing demo call to action are unchanged. `Follow one issue` in the introduction now points to `#transformer-incident`; `#follow-the-response` still resolves.
- **`/infinit-flow`**: the LC2 workflow crop sits beside the `You got workflows?  We do workflows.` introduction with the supplied caption. The routing illustration and its four columns are unchanged below it.
- **`/infinit-control`**: the hero is two columns with the LC5 decision list (through the Ticket column) beside the opening copy, replacing the full-width asset detail figure. The `Keep the wider operation in view.` section and its map are removed. At `#work-completion-vs-recovery`, the LC7 chart sits between the introduction and the Cooling Loop B worked example, with one sentence and the link `Follow the transformer incident`.
- **Unchanged**: `/platform` (product tour), `/industries`, `/singularity`, `/infinit-signal`, `/use-cases/data-center-cooling` and its other incoming links.
- **Shared implementation**: `src/app/content/transformerIncident.ts` (crops, alt text, captions, chapter order), `src/styles/transformer-incident.css`, and three additions to `ProductViews.tsx` / `productViews.ts`: an optional phone crop per view (`mobileImage`, 640 pixels and below), an optional display-width cap (`maxDisplayWidth`), and `showAudience` / `enlarge` switches. Selectors now also choose on Enter and Space in their own key handler.
- **Assets**: originals in `assets/originals/2026-12-transformer-incident/` (seven `2880×1800` PNGs; the request named `.webp`, but PNGs with the same base names were what was supplied). `python3 scripts/prepare-product-screenshots.py --incident` writes twelve crops to `public/images/product-views/transformer-*` in AVIF and WebP at several widths plus a JPEG fallback. Crop rectangles are listed in that script and in `content-source/image-inventory.json`. The full captures are not in `public/`.
- **Removed from `public/`**: `operations-overview-map*` (`hud.png` is unpublished; the original is kept).
- **Governance**: claim `CLM-CTRL-005` and release-gate entry `LM-WEB-INCIDENT-001` added; `route-claims.json` updated for `/`, `/how-it-works`, `/infinit-flow`, and `/infinit-control`; a new test checks the seven sources, the crops, the anchor, the closed-versus-amber text, and the editorial rules.
- **Checks**: `npm run validate` passes (18 tests). In a browser at 1440×900 and 390×844: no horizontal overflow on `/` or `/how-it-works`; the Home link lands with the walkthrough heading in view below the header; each of the three selectors was operated by keyboard (arrow keys, Enter) or by tap and changed image, caption, and alt text together; all seven sources loaded in their assigned views; the chapter 4 chart, outcome record, and amber sentence are visible without interaction.
- **Open points for review**:
  1. The LC3 `Selected Ticket` panel itself reads `Infinite Flow · Power Distribution`. It is shown as captured. A recapture with the public name, or dropping that second view, would remove it.
  2. On a phone the two chapter 4 panels are about 325 CSS pixels wide, so their small labels are hard to read without `Enlarge screenshot`. The shape of the curves and all the facts in the HTML beside them are readable.
  3. The LC2 crop is a region of the workflow canvas, so neighbouring paths and the top edge of the next asset step are cut at its edges.
  4. One sentence was written for this change and was not in the request: the text beside the chart on `/infinit-control`.
  5. `public/sitemap.xml` was already modified in the working tree before this work (regenerated dates) and is left uncommitted.

## Product screenshot update (2026-11-22)

Branch `cursor/product-screenshot-evidence-1094` was merged to `main` as PR #21 on 2026-11-22. The corrected trend capture follows on branch `cursor/publish-equipment-trends-1094`, which is not merged. Nothing was deployed by this work.

- **`/`**: The section after the hero is now `INSIDE LAST MILE` / `See the whole operation. Know where to look next.` with `Ops.png` across the content width, the caption `Operations overview: site status, incoming data and selected-site context in one place.`, and the links `Request a demo` -> `/demo` and `Explore the product views` -> `/platform#product-tour`. The platform overview illustration and its four mobile crops no longer appear on Home. Hero, industries, service, and closing sections are unchanged.
- **`/platform`**: The hero keeps its headline, paragraph, and calls to action. A new `#product-tour` explorer (`EXPLORE THE PRODUCT` / `From the whole operation to the individual asset.`) shows `Operations overview` (default), `Asset detail`, and `Equipment trends`. The platform overview illustration moved into a collapsed disclosure, `How the four products work together`, immediately before `#products`. `#products`, `#built-for-your-operation`, and the closing call to action are unchanged.
- **`/infinit-control`**: The hero is stacked; `Asset_detail.png` sits across the content width under the introduction. `Keep the wider operation in view.` now shows `hud.png` with the new paragraph and caption; the control-room caption is removed. Roles, `#work-completion-vs-recovery`, and its interactive states are unchanged.
- **`/our-service`**: `The conversation is part of the product.` and its operations-channel card are replaced by `THE PEOPLE BEHIND YOUR PLATFORM` / `A clearer view for the people supporting you.` with two selectable Cloud Operations team views (`Site context` default, `Connected sites`). Service promise, commitments, response steps, and ambition are unchanged.
- **Shared implementation**: `src/app/components/makeover/ProductViews.tsx` (`ProductViewFigure`, `ProductViewExplorer`, enlarged-view dialog), `src/app/content/productViews.ts` (asset and copy configuration with `audience` and `published`), `src/styles/product-views.css`, and `scripts/prepare-product-screenshots.py` (requires Pillow 11.3+). Adding a screen is one script entry, one configuration entry, and one line in a view set.
- **Assets**: originals in `assets/originals/2026-11-product-screenshots/` (supplied at `2880×1800`, the same 16:10 proportion as the `2048×1280` stated in the request; nothing is upscaled). Delivery files in `public/images/product-views/` at `640w`, `960w`, `1280w`, `1920w`, `2880w` in AVIF and WebP plus a `1440w` JPEG fallback. The two Cloud Operations views are delivered at `2880×1692` after the bottom crop.
- **Trend view published (later on 2026-11-22)**: a corrected `Asset_Trend.png` was supplied and replaces the withheld capture. `Equipment trends` is now the third tab in the `/platform` explorer. No image is outstanding. `Asset_detail.png` was then recaptured from the same data, so the asset detail and trend views now show the same readings for Transformer T2 (`16.3 MVA`, `60.6 °C`, `82.3 °C`).
- **Unused after this change**: `public/images/platform/field-command-v2*` and `public/images/platform/mission-control-v2*` are no longer referenced by any route (marked `superseded_not_displayed`). They were left in place because `scripts/optimize-approved-imagery.py` still lists them.
- **Checks**: `npm run validate` passes. The four routes were checked at 1440×900 and 390×844 for layout, horizontal overflow, selector keyboard behavior, the enlarged view (Escape, Close, focus return, pan), and the `#product-tour`, `#products`, and `#work-completion-vs-recovery` anchors.

## Home and Platform presentation edits (2026-10-26)

- **`/`**: Removed `Illustrative platform view`. The caption `Your existing systems. One connected operating response.` is centered under the platform overview image on desktop and under the narrow-screen crops.
- **`/platform`**: Removed `Illustrative platform view`. The products heading is two lines (`Four products.` / `One connected operation.`) with no introduction paragraph. `We speak your language.` opens with a centered logo group for OPC UA, Modbus, Rockwell, and DNP3. `Your names matter. Your context stays.` opens with a centered ISA logo linked to ISA-95, and no longer includes the live-import, SI-normalization, summary list, or “No UNS yet” copy. The `Keep work moving with Infinit-Flow.` panel no longer shows `Optional`. The n8n and OpenTelemetry logos are centered. The trademark line and `Bring us your systems list.` transition are removed.
- **Canonical sources:** `content-source/pages/home.md`, `content-source/pages/platform.md`, and the platform overview caption in `content-source/image-inventory.json`.
- **Still awaiting confirmation before production release:** Modbus and DNP3 connection scope, the Rockwell logo as a connection claim, ISA-95 model rules, embedded n8n rights, and OpenTelemetry metrics/logs/traces. The removed SI-normalization sentences must not return without technical confirmation.

## Homepage (`/`) and Platform page (`/platform`) platform overview illustration update (2026-10-19)

- **Preserved original attachment**:
  - `assets/originals/2026-10-approved/last-mile-platform-overview-placemat.jpg` (`1024×625`, `384.5 KB`)
- **Derived web assets (`public/images/platform/`)**:
  - Full-width cleaned illustration (`1024×470` native useful resolution with printed `LAST MILE` identifier, headline, supporting sentence, product-caption strip, and navy takeaway/footer band removed):
    - `platform-overview-illustration-1024.avif` (`1024×470`, `91.3 KB`), `platform-overview-illustration-1024.webp` (`1024×470`, `93.1 KB`)
    - `platform-overview-illustration-800.avif` (`800×367`, `62.5 KB`), `platform-overview-illustration-800.webp` (`800×367`, `63.0 KB`)
    - `platform-overview-illustration-640.avif` (`640×294`, `44.7 KB`), `platform-overview-illustration-640.webp` (`640×294`, `45.0 KB`)
    - `platform-overview-illustration.jpg` (`1024×470` fallback, `144.1 KB`)
  - Four intentional narrow-screen detail crops:
    - `platform-overview-crop-signal.{avif,webp,jpg}` (`384×312`, `39.4 KB` / `40.8 KB` / `55.3 KB`) — existing industrial equipment and Infinit-Signal intake/verification.
    - `platform-overview-crop-singularity.{avif,webp,jpg}` (`300×312`, `22.7 KB` / `23.5 KB` / `34.0 KB`) — Singularity shared operational model.
    - `platform-overview-crop-flow.{avif,webp,jpg}` (`192×306`, `10.0 KB` / `9.8 KB` / `17.2 KB`) — Infinit-Flow workflow sequence.
    - `platform-overview-crop-control.{avif,webp,jpg}` (`232×376`, `15.7 KB` / `15.9 KB` / `26.1 KB`) — Infinit-Control operator display and recovery confirmation.
- **Route updates**:
  - **`/platform` (`src/app/pages/PlatformPage.tsx`, `src/styles/platform-page.css`)**: Replaced the opening worker-photograph hero and the separate `"Four products. One connected response."` band with a stacked composition (`THE LAST MILE PLATFORM`, `"Turn operational complexity into proven outcomes."`, supporting paragraph, `Request a demo` → `/demo`, `Explore the four products` → `#products`, full-width illustration, and five aligned HTML caption columns for `Your existing systems`, `Infinit-Signal`, `Singularity`, `Infinit-Flow` with `Optional` label, and `Infinit-Control`, plus `Illustrative platform view.`). Preserved the detailed four-product section (`#products`), `#built-for-your-operation` four-column section, and closing demo invitation unchanged.
  - **`/` (`src/app/pages/HomePage.tsx`, `src/styles/website-review.css`)**: Preserved the Chuck hero unchanged and replaced `"Seeing a problem is only the start."` with `"See how the pieces come together."` (`FROM WARNING TO RESOLUTION`), supporting paragraph, full-width illustration (with the four detail crops on narrow screens), compact caption (`"Your existing systems. One connected operating response."`), `"Illustrative platform view"`, and links `Explore the platform` → `/platform` and `See how it works` → `/how-it-works`.

## `/platform` `#built-for-your-operation` section and Infinit-Flow optionality alignment (2026-10-19)

- **Scope (`src/app/pages/PlatformPage.tsx`, `src/styles/platform-page.css`, `content-source/pages/platform.md`)**:
  - Replaced `"Work with the systems you already use."` (`section.pf-fit`) with `#built-for-your-operation` (`BUILT TO FIT YOUR OPERATION` / `"Your systems. Your standards. We’ve got you."`) immediately after the four product descriptions and before `"See how Last Mile could work in your operation."`
  - Arranged the section content into one unified horizontal row of four equal-width, equal-height panels on desktop (`>= 1200px`, two columns from `768px–1199px`, one column below `768px`) over a pale steel-blue background with a subtle radial highlight, white surfaces, fine steel borders, 12px rounded corners, and a 3px Last Mile blue top accent:
    1. `"We speak your language."` — connection/network line icon (`RadioTower`), industrial technology narrative, compact lightly tinted text chips (`PLCs`, `OPC UA`, `Modbus`, `DNP3`) with `PLCs` treated as an equipment category and external links to official `OPC UA`, `Modbus`, and `DNP3` specifications, connection-scope guidance, and bottom-aligned internal link `Explore Infinit-Signal` → `/infinit-signal`.
    2. `"Your names matter. Your context stays."` — hierarchy/data-structure line icon (`Network`), Unified Namespace (`UNS`) and `ISA-95`-aligned operational model narrative, traceability and unit-normalization guidance, 3-item summary (`Equipment names preserved.`, `Existing relationships carried forward.`, `Measurements made consistent.`), and bottom-aligned internal link `Explore Singularity` → `/singularity`.
    3. `"Keep work moving with Infinit-Flow."` — official linked `n8n` logo + `Optional` label, workflow explanation, explicit optional-module statement, and bottom-aligned internal link `Explore Infinit-Flow` → `/infinit-flow`.
    4. `"Visibility into the service you rely on."` — official linked `OpenTelemetry` logo and platform-monitoring explanation, followed below the grid by discreet trademark attribution and the closing transition (`"Bring us your systems list. We’ll help map the right starting point."` + `Discuss your setup` → `/demo`).
  - Added the restrained `"Optional"` product-information label beside `Infinit-Flow` in the four-product overview, the `Infinit-Flow` detailed product section, and the `Infinit-Flow` panel in `#built-for-your-operation` on `/platform` only.
- **Official local logo assets**:
  - `public/images/platform/logos/n8n-logo-dark.svg` — downloaded from `https://n8n.io/brandguidelines/` (`https://n8n.io/brandguidelines/logo-dark.svg`), rendered at `108px` width (`>= 100px` minimum width) with clear space, linked to `https://n8n.io/`.
  - `public/images/platform/logos/opentelemetry-horizontal-color.svg` — downloaded from `https://github.com/cncf/artwork` (`projects/opentelemetry/horizontal/color/opentelemetry-horizontal-color.svg`), rendered at `136px` width with clear space, linked to `https://opentelemetry.io/`.
- **Sentences built in preview awaiting technical or commercial confirmation before public production release**:
  1. *"Last Mile connects to PLCs and industrial systems through supported OPC UA, Modbus and DNP3 connections, bringing equipment information into a shared operational view."* (and `Modbus · DNP3` in `PLCs · OPC UA · Modbus · DNP3`) — `OPC UA` and the `Last Mile Synapse` edge gateway workstream are recorded in `PROD-SIGNAL-001` and `CLM-IMPL-002`, whereas `Modbus` and `DNP3` connection methods and gateway/adapter requirements are not yet recorded in approved product contracts.
  2. *"If you already use a Unified Namespace (UNS), Last Mile preserves those names and relationships as it maps your information into an ISA-95-aligned operational model."* — Source-to-SSOM crosswalk preservation of source names and relationships is documented in `PROD-SINGULARITY-001`, `CLM-SING-001`, and `CONCEPT-UNS-001`, whereas specific implemented `ISA-95-aligned` model rules require technical owner confirmation.
  3. *"Through supported live connections or imports, we build on the structure you already have. Where appropriate, measurements are normalized to consistent SI units, while original values, units and source references remain traceable."* (and summary item *"Measurements made consistent."*) — Configured live subscriptions, batch file imports, and COR conversion lineage fields are documented in `PROD-SIGNAL-001` and `PROD-SINGULARITY-001`, whereas live namespace/equipment structure import behavior and automated normalization of measurements to SI units require technical owner confirmation.
  4. *"Infinit-Flow uses embedded n8n technology to coordinate work across your people and systems. Add it when you want Last Mile to organize workflows, approvals and automated tasks."* — `PROD-FLOW-001` currently references a durable workflow engine (e.g., Temporal) and does not yet document embedded `n8n` or commercial embedding license clearance in `docs/founder-os/IP_REGISTER.md`.
  5. *"Last Mile uses OpenTelemetry to collect metrics, logs and traces from its cloud services, helping our team monitor performance and investigate problems."* — Requires technical owner confirmation that all three telemetry types (`metrics, logs and traces`) are actively collected via OpenTelemetry in Last Mile's cloud services.

## Resources section cleanup and targeted copy/punctuation refinements (2026-10-17)

- **Branch**: `review/resources-cleanup-2026-10-17` (all pre-existing uncommitted refinements preserved).
- **Four general site edits**:
  - Updated `/infinit-flow` explanatory heading to `"You got workflows?  We do workflows."`
  - Updated `/why-last-mile` hero headline to `"The platform Industry has been waiting for."`
  - Removed `"concept illustration"` and `"conceptual illustration"` labels across the site.
  - Removed em-dashes (`—`) across active pages and shared components while preserving archived historical press releases intact.
- **Withdrawn hubs, downloads, and concept articles**:
  - Withdrew `/resources/architect-reference-center` and `/resources/pmo-implementation-hub` and removed `/downloads/architect-reference/last-mile-{soc-2,iso-27001,iec-62443}-reference-matrix.csv` from `public/downloads/`, preserving source files in `archive/2026-10-withdrawn-resources/`.
  - Withdrew eight uncurated `/resources/industrial-concepts/*` routes (`semantic-interoperability`, `opc-ua`, `digital-twins`, `industry-5-0`, `ot-cybersecurity`, `data-spaces`, `plug-and-produce`, `autonomous-operations`). Direct URLs to withdrawn pages render `<NotFound />` in the SPA and have `410 Gone` rules in `public/.htaccess` and `public/_redirects`.
- **Rebuilt `/resources` and curated `/resources/industrial-concepts`**:
  - Rebuilt `/resources` with `"See Accountable Operations in practice."`, one featured operating example (`"When a normal temperature hides a cooling problem."`), three simple article rows, three optional additional examples (`Compressed-air response`, `Lift-station response`, `Refrigeration response`), and a closing CTA (`"Start with one operating challenge."`).
  - Curated `/resources/industrial-concepts` (`"Accountable Operations, explained"`) to three rewritten plain-English articles: `operational-outcome-thread` (`"Why closing a ticket isn't the same as fixing the problem"`), `industrial-ai` (`"Where AI helps in operations, and where people stay in charge"`), and `uns-and-ssom` (`"Why equipment data needs shared context before teams can act"`).
- **Simplified `/use-cases` and four operating scenarios**:
  - Updated `/use-cases` index (`"Illustrative operating scenarios"`) and simplified `/use-cases/data-center-cooling`, `/use-cases/municipal-wastewater`, `/use-cases/manufacturing-compressed-air`, and `/use-cases/cold-storage-refrigeration` to the five-part narrative structure (`What needs attention`, `Who needs to respond`, `How the response stays connected`, `How recovery is checked`, and closing CTA), one 6-stage process explanation (`Evidence → Understand → Decide → Coordinate → Act → Verify`), one compact evidence table, role titles instead of fictional personal names, and the required top illustrative notice.
- **`/why-last-mile` “Why Now?” section (`WhyLastMilePage.tsx`, `supporting-pages.css`, `supporting-review.md`)**:
  - Added the `"Why Now?"` section (`"Industry is moving fast. Give your team the capacity to keep pace."`) immediately below the `"WHY LAST MILE"` hero introduction and before the `"ACCOUNTABLE OPERATIONS"` outcome band (`"Keep the response connected until the result is clear."`), with two supporting editorial columns on desktop (`"Your team already has a day job."` and `"More data should mean clearer decisions."`) and the closing line (`"Put your existing systems, and your team’s expertise, to work together."`).
- **Navigation `"Home"` link & direct `contact@lastmileinc.ai` form delivery (`SiteShell.tsx`, `ContactLastMileForm.tsx`, `ContactForm.tsx`, `OEMForm.tsx`, `submitContactEmail.ts`, `public/api/contact.php`)**:
  - Added `"Home"` (`href="/"`) to the left of `"Platform"` in desktop navigation and at the top of mobile navigation.
  - Replaced all HubSpot CRM (`api.hsforms.com`) and EmailJS form submissions with `/api/contact.php` (`public/api/contact.php`) and `src/app/lib/submitContactEmail.ts`, sending all website inquiries (`/demo`, `/private-beta`, `/contact`, and OEM/partner forms) directly to `contact@lastmileinc.ai` with Exchange-friendly headers (`X-LastMile-Inquiry-Type`, `X-LastMile-Organization`, `X-LastMile-Source-Page`, `Reply-To`) and a structured JSON payload block, and presenting a clean confirmation message (`"Thank you for reaching out. We have received your message and will be with you shortly."`).

## Final content and branding refinement (2026-10-17)

- **Protected pages (`/` and `/platform`)**: Preserved `HomePage.tsx` and `PlatformPage.tsx` page bodies, hero headlines, supporting copy, hero images, section order, image placements, layouts, and interactions untouched; only the shared updated company logo (`public/logo.png`) and product submenu descriptions appear on them via `SiteShell.tsx`. Suggested plain-English body-copy improvements for Home and Platform are reported separately.
- **Company logo replacement (`last-mile-logo-hd.png`)**: Preserved the untouched original (`1024×426` RGBA) at `assets/originals/2026-10-approved/last-mile-logo-hd.png`, updated `public/logo.png` (`710×426` RGBA, trimming only pure `alpha == 0` horizontal empty margins while preserving 100% of visible artwork and aspect ratio) and `public/favicon.png` (`64×64` RGBA symbol-only rings), and updated `SiteShell.tsx`, `Navbar.tsx`, `Footer.tsx`, `shared-chrome.css`, and `website-review.css` with `aria-label="Last Mile home"` and explicit `710 / 426` aspect-ratio sizing.
- **Product menu descriptions (`SiteShell.tsx` & compact product cards)**: Updated to the four approved descriptions (`Infinit-Signal`: `"Reliable data from your existing systems"`, `Singularity`: `"Understand your equipment in context"`, `Infinit-Flow`: `"Keep work moving across teams and systems"`, `Infinit-Control`: `"See what needs attention and what changed"`).
- **Specific scenario, recovery, and alignment fixes**:
  - **`/how-it-works` (`HowItWorksPage.tsx`)**: Updated the cooling walkthrough example and supporting card rows to match the linked Data Center Cooling Redundancy scenario (`CHWP-02` failed start while room temperature remains in range, followed by post-work verification of pump operation, pressure, temperature, and stability period).
  - **`/use-cases/data-center-cooling` (`OperatingScenarioComponents.tsx`)**: Attributed `14:32:18` (`RUN command issued`) and `14:32:23` (`Pump status remains Stopped`) to `BMS / SCADA (BMS-DC03-01)`, kept `AUTO · Infinit-Signal` on `14:32:26` (`Infinit-Signal accepts the qualified mismatch`), and attributed `14:39:28` (`Provider dispatch M-88214 accepted`) to `Mechanical service provider · Recorded in Infinit-Flow`.
  - **`/infinit-control` (`InfinitControlPage.tsx`)**: Replaced the duplicated `Why` sentence in `Work complete · Stability in progress` with `"Pressure and the required stability window have not met the recovery criteria."`
  - **`/demo` (`DemoPage.tsx`, `supporting-pages.css`)**: Top-aligned the left introduction with the top of the right-hand form content area on desktop (`> 1080px`).
- **Plain-English editorial pass & `/about` status**: Refined buyer-facing explanations on `/infinit-signal`, `/singularity` (including the plain-English explanation of `operational world model`), `/infinit-flow`, `/infinit-control`, `/how-it-works`, `/about`, and Category B resource/use-case introductions while preserving technical contracts inside existing `<details>` disclosures. Left `/about` factual identity copy unchanged (`Founder biography material still needed`).

## Sales-content and presentation refinement (2026-10-16)

- **Protected pages (`/` and `/platform`)**: Preserved `HomePage.tsx` and `PlatformPage.tsx` page bodies, hero headlines, supporting copy, hero images, section order, image placements, layouts, and interactions untouched; updated only demo CTA button wording from `"Book a demo"` to `"Request a demo"` and shared header/footer navigation.
- **`/infinit-signal` & `/infinit-flow` explanatory sections**: Removed internal positional labels (`Left / qualification region`, `Central context region`, `Right region`, `01 · LEFT`, `02 · BRANCHING`, `03 · DESTINATIONS`, `04 · RETURN JUNCTION`, `LEFT REGION · SINGULARITY HANDOFF`, `RIGHT RETURN JUNCTION`), reduced nested figure borders/shadows, and replaced duplicated card grids below the explanatory diagrams with clean editorial columns (`Qualify incoming information`, `Connect operational context`, `Coordinate work and oversight` on `/infinit-signal`; `Operating context`, `Rules and approvals`, `People and systems`, `Progress and evidence` on `/infinit-flow`).
- **`/why-last-mile`**: Reframed around buyer decision criteria (`Your systems see parts of the problem. Last Mile connects the response.`), updated the four buying reasons and demo questions, added the contextual link `See work completion versus recovery` → `/infinit-control#work-completion-vs-recovery`, and tightened the service differentiation block (`A team that stays involved.`).
- **`/infinit-control` & `/singularity`**: Added `#work-completion-vs-recovery` anchor, updated heading (`The work is complete. Is the operation recovered?`), and added three scannable summary rows (`Work:`, `Operating result:`, `Why:`) on `/infinit-control`; added the text-led illustrative example (`What does this pump failure put at risk?`) on `/singularity`; preserved formal canonical claim strings inside expandable `Technical details` disclosures.
- **Use-case pages (`/use-cases/manufacturing-compressed-air` & `/use-cases/data-center-cooling`)**: Updated `Operator's reality` headings/intros, consolidated the duplicated six-stage Accountable Operations explanation and `AuthorityStrip`, and fixed timeline stage mapping (`SAP WO-18427 created` → `Coordinate` / `ASSIST · Infinit-Flow`; `Maya Chen acknowledges the response` → `HUMAN AUTHORITY · Maya Chen · Critical Facilities · Infinit-Control`).
- **Unified navigation, `/resources`, and `/demo`**: Streamlined primary navigation in `SiteShell.tsx` and `Root.tsx` (`Platform` with accessible pointer/keyboard submenu to `Infinit-Signal`, `Singularity`, `Infinit-Flow`, `Infinit-Control`, plus `How it works`, `Industries`, `Why Last Mile`, `Resources`, and `Request a demo`), re-anchored `/resources` around buyer evaluation in the 6-item order without the prominent `"Prior strategic chapter"` section, and lowered demo friction on `/demo` (`See Last Mile take an operating issue from warning to verified recovery.` / `Bring a question. We’ll bring an example.`).
- **Deferred item**: Founder credibility section on `/about` deferred (`approved biography needed`).

## Remaining marketing-page cleanup and integration review (2026-10-16)

- **Internal review chrome removed from customer-facing supporting routes**: Added `/how-it-works`, `/industries`, `/why-last-mile`, `/our-service`, `/about`, `/demo`, and `/private-beta` to `routesWithoutReviewChrome` in `src/app/components/makeover/SiteShell.tsx` so the obsolete top `.concept-bar` (`LAST MILE / WEBSITE CONCEPT · Team design review`) and bottom `.review-note` (`DESIGN REVIEW · Click a Screenshot Placeholder...`) no longer appear by default on customer-facing pages (`?review=1` remains available for internal inspection).
- **Placeholder screenshot boxes and legacy assets replaced with factual code-native cards (`src/styles/supporting-pages.css`)**:
  - **`/how-it-works`**: Preserved the interactive 6-stage Accountable Operations ring (`accountable-operations-loop-v3.png`) unchanged; replaced the three `<Screenshot>` placeholder boxes in `#follow-the-response` with structured operational response cards (`1. Evidence · 2. Understand`, `3. Decide · 4. Coordinate · 5. Act`, `6. Verify`) linked to `/use-cases/data-center-cooling`, and added direct links on the four product family cards to `/infinit-signal`, `/singularity`, `/infinit-flow`, and `/infinit-control`.
  - **`/our-service`**: Replaced the `<Screenshot index={4} />` placeholder box with a structured `Operations Channel · Built-in Chat` card while preserving all six canonical service claims (`CLM-SERVICE-001` through `CLM-SERVICE-006`).
  - **`/about`**: Replaced the legacy unapproved `/images/home/industrial-orchestration-hero-v3.png` banner with a code-native operational responsibility charter panel (`01 · Dependable context`, `02 · Governed coordination`, `03 · Verified recovery`) and enabled canonical indexing metadata.
  - **`/industries` (`IndustryExplorer.tsx`)**: Connected each industry tab (`Manufacturing`, `Data centers`, `Cold storage`) to its canonical reference use case (`/use-cases/manufacturing-compressed-air`, `/use-cases/data-center-cooling`, `/use-cases/cold-storage-refrigeration`) alongside the `/demo` CTA.
- **Conversion experience (`ContactLastMileForm.tsx`, `/demo`, `/private-beta`, `/contact`)**: Added explicit next-step descriptions, accessible `aria-invalid` and `role="alert"` field validation, concise collapsible optional fields (`Add systems and recovery details (optional)`) on `/contact`, removed the unverified "within two business days" response-time promise, and clarified preview-mode simulation disclosure (`Preview check complete. Submission is simulated in this preview environment...`).
- **Protected pages preserved untouched**: `/` (`HomePage.tsx`) and `/platform` (`PlatformPage.tsx`) remain completely unmodified.

## Operating use-case introductory presentation updates (2026-10-16)

- **Three updated use-case pages**:
  - **`/use-cases/manufacturing-compressed-air`** (301 aliases: `/use-cases/manufacturing`, `/use-cases/compressed-air-header`): Updated introductory headline (`Keep compressed-air issues connected to the response.`), supporting copy, and primary introductory visual (`manufacturing-compressed-air.webp`, `1024×640`, delivered at `640w`, `800w`, `1024w` AVIF/WebP + `.webp` fallback).
  - **`/use-cases/cold-storage-refrigeration`** (301 aliases: `/use-cases/cold-storage`, `/use-cases/cold-storage-evaporator`): Updated introductory headline (`Carry refrigeration issues through to verified recovery.`), supporting copy, and primary introductory visual (`cold-storage-refrigeration-v2.webp`, `1024×576`, delivered at `640w`, `800w`, `1024w` AVIF/WebP + `.webp` fallback; `cold-storage-refrigeration.png` marked `superseded_not_displayed`). Framed as cold-storage refrigeration context (`Concept illustration`) without claiming every visible component is an evaporator or a customer installation.
  - **`/use-cases/municipal-wastewater`** (301 alias: `/use-cases/wastewater-lift-station`): Updated introductory headline (`Keep lift-station response coordinated.`), supporting copy, and primary introductory visual (`municipal-wastewater.webp`, `1024×640`, delivered at `640w`, `800w`, `1024w` AVIF/WebP + `.webp` fallback), preserving pumping and wet-well lift-station terminology.
- **Technical & component alignment**: Preserved all substantive scenario datasets, `scenario.thesis` framing (in the `OPERATOR'S REALITY` section intro), recovery contracts, and code-native process maps. Fixed `ResponseTimeline` in `src/app/components/OperatingScenarioComponents.tsx` so timeline milestones map to their actual Accountable Operations Loop stage (`Evidence`, `Understand`, `Coordinate`, `Act`, `Verify`) rather than array index.
- **Preserved baselines**: `/`, `/platform`, `/how-it-works`, `/infinit-signal`, `/singularity`, `/infinit-flow`, `/infinit-control`, and `/use-cases/data-center-cooling` remain unchanged.

## /infinit-flow and /infinit-control product page updates (2026-10-16)

- **`/infinit-flow`**: Moved `/infinit-flow` under `ReviewRoot` in `src/app/routes.ts` and suppressed review chrome in `SiteShell.tsx`. Rebuilt `src/app/pages/InfinitFlowPage.tsx` (`src/styles/infinit-flow-page.css`) with the `infinit-flow-control-room.png` (`1672×941`) hero concept illustration (`Keep work moving across people and systems.`), the `Industrial Data Flow Network.png` (`1672×941`, delivered as `orchestration-routing-web-v4`, superseding `orchestration-routing-v3.png`) main explanatory illustration with four live labels (`Operating context`, `Response rules and approvals`, `People and connected systems`, `Progress and return evidence`), and a concise two-column editorial layout for `Automate within the rules of your operation.` distinguishing recommended, approved, and executed actions and explaining how every handoff preserves responsibility, required approval, work status, and return evidence.
- **`/infinit-control`**: Moved `/infinit-control` under `ReviewRoot` in `src/app/routes.ts` and suppressed review chrome in `SiteShell.tsx`. Rebuilt `src/app/pages/InfinitControlPage.tsx` (`src/styles/infinit-control-page.css`) with the `field-command-v2.png` (`1536×1024`) hero concept illustration (`Know what needs action. See what changed.`), role-based explanations for Operators, Shift leads, and Leaders, the `mission-control-v2.png` (`1672×941`) supporting oversight illustration (`Keep the wider operation in view.`), and an interactive illustrative Cooling Loop B (`CHWP-02` / `SAP WO-18427`) comparison showing that completed work is one milestone and operating evidence determines whether recovery is established or further response is needed.
- **Preserved baselines**: `/` (`HomePage`), `/platform` (`PlatformPage`), `/how-it-works` (labeled Accountable Operations ring), `/infinit-signal`, and `/singularity` remain unchanged.

## /infinit-signal and /singularity product page updates (2026-10-16)

- **`/infinit-signal`**: Preserved the `platform-infinit-signal` (`AI-Powered Factory Inspection Line(1).png`) hero image and updated the hero headline (`Make operational data dependable.`) and supporting copy. Added the main explanatory pipeline illustration (`Futuristic Factory-to-AI Data Pipeline.png`, delivered as `signal-handoff-web-v3` at `640w`, `960w`, `1280w`, `1672w` AVIF/WebP + `.png` fallback; `ai-ready-handoff-v2.png` preserved in originals as `superseded_not_displayed`) with live HTML/SVG region headings (`Infinit-Signal — Ingest and qualify.`, `Singularity — Shared operational context.`, `Connected work and oversight — Infinit-Flow + Infinit-Control.`) and five live qualification labels (`1. Preserve source identity` .. `5. Structure consistent records`), plus the compact selectable 4-condition Record-Handling Example (`Current information`, `Repeated delivery`, `Delayed information`, `Incomplete information`) labelled as illustrative and preserving event time vs. arrival time.
- **`/singularity`**: Moved `/singularity` (and `/ssom` redirect) under `ReviewRoot` in `src/app/routes.ts` and suppressed review chrome in `SiteShell.tsx`. Rebuilt `src/app/pages/SSOMPage.tsx` with locally scoped styles in `src/styles/singularity-page.css`, `platform-singularity` (`Smart Water Treatment Plant Monitoring(1).png`) hero image, `semantic-operating-record-v3` (`1672×941`) main explanatory illustration with three live labels (`Source information`, `Connected context`, `Shared operating record`), four operational context questions, and an optional expandable technical reference section preserving the Standardized Semantic Object Model (`SSOM`), the `CHWP-02` source-identity crosswalk, UNS comparison, and Data Trust boundaries.
- **Preserved baselines**: `/` (`HomePage`), `/platform` (`PlatformPage`), and `/how-it-works` (including the labeled Accountable Operations ring) remain unchanged.

## Home hero high-resolution Chuck replacement and /infinit-signal rebuild (2026-10-16)

- **Home hero (`/`)**: Replaced `Picture10(1).jpg` (`443×540`) with `chuck.png` (`1086×1448`, `3:4` portrait) preserved at `assets/originals/2026-10-approved/chuck.png`. Generated responsive `400w`, `600w`, `800w`, and `1086w` AVIF/WebP derivatives plus an optimized `1086×1448` JPEG fallback (`public/images/home/home-chuck-hero.jpg`). Updated `HomePage.tsx` and `.lm-home .home-hero-image` in `website-review.css` to target ~448px desktop width while preserving the natural `3:4` portrait ratio and full-width mobile fit.
- **`/infinit-signal` rebuild**: Moved `/infinit-signal` into `ReviewRoot` in `src/app/routes.ts` (with `/products/infinit-signal` redirecting to `/infinit-signal`), suppressed `.concept-bar` and `.review-note` on `/infinit-signal` in `SiteShell.tsx`, and rebuilt `src/app/pages/InfinitSignalPage.tsx` with locally scoped styles in `src/styles/infinit-signal-page.css` using the 5-section buyer narrative, `platform-infinit-signal` (`1448×1086`, `4:3`) hero concept illustration, code-native stage diagram, two-column system fit comparison, and 4-card connected platform strip.
- **Recommended next review priority**: `/demo` as the immediate conversion destination (linked from `/`, `/platform`, and `/infinit-signal`), followed by `/singularity`, `/infinit-flow`, and `/infinit-control`.

## Home and Platform approved imagery (2026-10-15)

- Preserved all 12 supplied original assets (6 active, 6 reserved, plus 1 superseded candidate) in `assets/originals/2026-10-approved/` and registered them in `content-source/image-inventory.json`.
- Generated optimized delivery sets via `scripts/optimize-approved-imagery.py`:
  - Home hero (`/`): `public/images/home/home-chuck-hero.{avif,webp,jpg}` at native `443×540` (not upscaled; displayed as a portrait card without caption overlay).
  - Platform hero (`/platform`): `public/images/platform/platform-inspection-team-{640,960,1280,1536}.{avif,webp}` and `.png` fallback at 3:2 (`1536×1024`), replacing the previous hero diagram while preserving the live-text four-product explanations in `.pf-hero-products`.
  - Platform product sections (`/platform`): `platform-infinit-signal`, `platform-singularity`, `platform-infinit-flow`, and `platform-infinit-control` at 4:3 (`640w`, `960w`, `1280w`, `1448w` AVIF/WebP plus `.png` fallback at `1448×1086`), each with a restrained `Concept illustration` caption below the image.
- Note on resolution: `Picture10.jpg` (`home-chuck-hero`) has native dimensions `443×540`; at ~350–376 CSS px desktop width, it provides ~1.18×–1.26× density rather than full 2× Retina (which would require ~750–800px source width). It is preserved at native resolution without artificial upscaling.

## /platform redesign (2026-10-15)

- Branch `review/platform-redesign-2026-10-15`, based on the accepted homepage checkpoint `ec52fa01` (on `review-pr17`). Preview: `preview.lastmileinc.ai/platform`. Not pushed, not merged.
- New page `PlatformPage.tsx` plus `platform-page.css` (scoped to `.lm-platform`, loaded only by this route). The route now uses the homepage shell. Review labels are hidden on `/platform`, as on `/`.
- Shared edits: `routes.ts` (moves one route), `SiteShell.tsx` (adds `/platform` to the review-chrome exclusion list), `SEO.tsx` with `index.html` and `vite.config.ts` (head-tag fix affecting the head metadata of every route; no visible change), plus governance files `claim-traceability.mjs`, `route-claims.json`, and `route-concepts.json`.
- Homepage and the seven accepted supporting routes are pixel-identical to the pre-change capture at five viewports.
- Open: real Infinit-Control product screenshot; the product pages (`/infinit-*`, `/singularity`) still use the legacy shell and technical copy.

## Homepage recovery (2026-10-15)

- Baseline: `cc0c329c` on `review-pr17` (tracks `origin/codex/website-design-review-2026-09-25`). The rejected overhaul is preserved locally on `snapshot/homepage-overhaul-2026-10-15` (`425c1181`, plus the recovered pre-existing `LaunchCountdownBanner.tsx` in `75e48023`). Not pushed, not for merge.
- Homepage: five sections built on baseline classes, with homepage styles scoped under `.lm-home`. Canonical copy: `content-source/pages/home.md`.
- Shared files: `SiteShell.tsx` hides review chrome on `/` only (shown with `?review=1`), instruments the header demo CTA, and updates the homepage-only `ServiceTeaser` copy. `website-review.css` changes are additive and scoped. Supporting routes were pixel-compared at five viewports against the baseline: 37 of 40 identical; the 3 `/platform` mobile differences match baseline-to-baseline capture noise.
- Retained: metadata deduplication, preview `noindex, nofollow` and `X-Robots-Tag`, production `index, follow`, on-palette social image, structured-data description, CTA events. Not retained: eager homepage import and font-loading change (no measured benefit).
- Open founder inputs: real product screenshots; verified release date/availability (no notice shown); claim registration for the hero's AI capability statement; demo duration.
- Validation: `npm run validate` passes. No merge or deployment.

## Editable corporate website design review

The founder authorized moving the Last Mile Homepage Concept into `LastMile-Inc/last-mile-website` so the team can edit the files and run the existing preview tunnel on port 5173. The review branch is `codex/website-design-review-2026-09-25`, based on main `d14c49d44aa2b80ad669621c8d3af8aa92577243`.

The source is the approved concept's homepage and seven supporting routes, including the personal-service narrative, named Cloud Operations engineers, proactive outreach, direct chat, and “Good Service Remembers...Great Service Anticipates.” Five real-product screenshot briefs remain visible for the founder to supply images.

## Implementation and canonical sources

- Updated `content-source/pages/home.md`, added `content-source/pages/supporting-review.md`, and registered the category and service claims before porting derivatives. No architecture marked `UNDER_REVIEW` was released.
- Ported the design into the existing React/TypeScript/Vite project, preserving the lockfile and deeper platform, product, resource, scenario, contact, and legal routes.
- Reused approved industrial and loop imagery and shared brand tokens. Review-page styles are scoped to the new layout.
- Added demo and private-beta routes using the existing HubSpot form integration. Development submissions are local review interactions and do not create CRM records.
- Set Vite's default listener to `0.0.0.0:5173`, enabled strict port selection, and explicitly allowed `preview.lastmileinc.ai` alongside the existing review hostname.
- Added `docs/website-design-review.md` with exact checkout/start instructions, the files to edit, image briefs, form behavior, and public-release considerations.

## Validation evidence

- `npm ci` succeeded.
- `npm run validate` passed: governance, concept consistency, TypeScript, lint, public claims, content traceability, all 15 existing/updated tests, production build, and published-output verification.
- Lint reports six existing Fast Refresh warnings in unchanged shared UI component files and no errors.
- `git diff --check` passed.
- The original Sites design had desktop and mobile visual review. Browser verification of the corporate-repo port could not be completed in this session: the local review server was unreachable from the browser environment. Do not treat the earlier visual check as a check of this port. Review the eight routes and form layouts on the test webserver before public release.

## Next steps for the team

1. Fetch the review branch and run `npm ci` then `npm run dev` on the test webserver. The existing tunnel remains the user's responsibility; it was not altered here.
2. Review copy, responsive layout, navigation, and demo/beta forms at `preview.lastmileinc.ai`; supply the five product screenshots and polish the source directly.
3. Validate the production CRM delivery and indexing policy before public release. Review-mode pages currently carry `noindex, nofollow` and a team-review label.
4. Obtain founder approval for merge and public release through the existing repository workflow.

No merge, public deployment, GCP mutation, repository ownership/visibility change, or revival of historical catalog automation is included. Historical foundation and ownership decisions remain recorded in `CURRENT_STATE.md`, `IP_REGISTER.md`, and `DECISION_LOG.md`.
