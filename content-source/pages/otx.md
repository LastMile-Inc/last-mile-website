---
content_id: PAGE-OTX-001
status: in_review
owner: Founder
last_reviewed: 2026-12-21
claim_maturity: [demonstrated]
depends_on: [GOV-DOCTRINE-001, GOV-CLAIMS-001, CLAIMS-REGISTRY-001]
used_by: [/otx]
---

# Last Mile OTX Page Contract and Copy

Directed by the Founder on 2026-12-21. Under review on branch `otx-front-door`; not approved for merge or publication.

## Job

A front door for prospective customers and the field sales team: one bold page that leads to the industry and equipment-maker data pages. The public name is `Last Mile OTX` (Operating Technology Exchange).

## Where the content lives

Every word, card, picture and link is in `src/app/content/otx.ts`. `src/app/pages/OTXPage.tsx` and `src/styles/otx-page.css` hold the layout only. Image sources and licences are in `public/images/otx/SOURCES.md`.

## Hero

**H1:** Last Mile OTX

**Line beneath:** Operating Technology Exchange

**Introduction:** Machine data from the plant floor, in one standard model. Browse by industry or by equipment maker.

**Image:** a picture slot beside the title, set by `heroImage` and `heroImageAlt` in the content file. While `heroImage` is empty the hero shows the title block alone, with no empty frame. The frame is 3:2 and the picture fills it; a picture made at 1200 x 800 and saved in `public/images/otx/` (for example `hero.svg`) is shown whole. The Founder will supply his own picture later (directed 2026-12-21); until then the slot stays empty. The Last Mile logo is not in the hero (directed 2026-12-21); the site header keeps its own.

## Companies

Directed 2026-12-21: a row titled `Companies`, directly beneath the hero and above Industries. It has one card, Larkhollow, with the company's name at the top and its logo beneath it; the whole card opens the company's page inside the site (`/otx/larkhollow`). Cards are kept in alphabetical order as more are added. A row with no cards is not shown.

## Industries

The first row follows the hero directly: no rule between them and little space (directed 2026-12-21, when Industries was the first row; it now applies to Companies). The usual rule separates the rows from one another.

Six cards in one row on desktop, in alphabetical order: Automotive, Brewing, Chemicals, Dairy, Pharmaceuticals, Water and Wastewater. Each card has the industry name at the top and a picture beneath it, and the whole card is one link to that industry's overview page.

## OEMs

Six cards in one row on desktop, in alphabetical order: Alfa Laval, GEA, KHS, Krones, Sidel, SMI. Each card has the maker's name at the top and its logo beneath it, and the whole card is one link to that maker's machine details page.

## Pages shown inside the site

Directed 2026-12-21, so that a visitor is not dropped from the website into a different application. A card whose page has a public link from Metabase opens that page inside the site, at `/otx/<name>` (for example `/otx/khs`), in the same tab: the Last Mile header and footer stay, a `Last Mile OTX` link leads back, and the page is shown in a frame as tall as its content, so the frame has no scroll bar of its own. The framed page carries its own title, so the site adds no visible heading.

- The public link goes in the card's `embed` field in the content file. Only addresses beginning `https://metabase.lastmileinc.ai/public/dashboard/` are framed; anything else is ignored.
- A public link can be opened by anyone who has it, without signing in. Creating or deleting one in Metabase is the Founder's decision. Deleting it there, and emptying `embed`, returns the card to its ordinary behavior.
- A card with an ordinary address and no public link still opens that address in a new tab. An ordinary Metabase address cannot be framed and asks the visitor to sign in.
- A name with no public link has no page inside the site: `/otx/<name>` returns to `/otx`.
- The frame pages load no script from any other site, are not in the sitemap, and carry `noindex, nofollow`.
- Signed embedding was considered and not used: it needs a secret key and a signing service on the web host.

## Rules

- No badge or status label of any kind on a card.
- A card with no destination yet looks the same as the others and is not a link. A card with no picture or logo yet shows a plain panel with the name.
- A link to a data page that has no public link opens in a new tab with `rel="noopener noreferrer"`.
- The page is not in the main navigation, the footer, or the sitemap, and carries `noindex, nofollow`, until the Founder decides where it is linked from.
- Small print at the foot of this page only: `All product names, logos and brands are the property of their respective owners.`
- The page makes no statement about the data behind the linked pages. The `narrative` field in the content file is reserved for the Founder's own wording and shows nothing while it is empty. Nothing on the page may present that data as customer data or as measured on a named maker's machines.
- Naming a maker, or showing its logo, states no partnership, certification, or validated integration (`GOV-CLAIMS-001`, integration claims).
- A maker's logo is shown whole and in its own colours, and only where a file with a recorded source and licence exists. Logos are never drawn, traced, recoloured or imitated.
- The six industry cards carry full-colour pictures supplied by the Founder (directed 2026-12-21, an explicit exception to the site palette rule for these pictures). None shows the site's hard-hat worker character. Each picture's source and licence is recorded in `public/images/otx/SOURCES.md`.

## Open points for the Founder's review

- The Companies row shows Larkhollow by name and logo. Under `GOV-CLAIMS-001`, nothing may present reference or example material as a customer's; whether the page needs wording that says what Larkhollow is, is open. The `narrative` slot is the place for it.
- The ownership and licence of the Larkhollow logo are not yet recorded.

- The introduction sentence is new wording. It is not yet in the claims registry or the route-use manifest; whether to register it, and at what maturity, is open.
- The Founder confirmed on 2026-12-21 that Last Mile holds the rights to the six industry pictures; where each came from and its licence are not yet written into `public/images/otx/SOURCES.md`.
- Four of the six industry pictures (Brewing, Chemicals, Pharmaceuticals, Water and Wastewater) were supplied narrower than 640 pixels.
- Rights to show the three makers' logos rest on their Wikimedia Commons records only. No maker has been asked.
- KHS, Sidel and SMI have no logo yet.
- The hero has no picture; the Founder will supply his own later.
