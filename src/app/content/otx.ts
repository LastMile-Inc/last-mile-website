/**
 * Last Mile OTX front door (/otx): every word, card, picture and link on the page.
 *
 * The page layout is in src/app/pages/OTXPage.tsx and never needs to change for an edit here.
 *
 * The page has three rows of cards, each kept in alphabetical order: `companies`, `industries` and `oems`.
 * A row with no cards is not shown.
 *
 * To change a card:
 *   - `name`   the name shown at the top of the card. Keep each row in alphabetical order.
 *   - `image`  the picture or logo, as a path under public/ (for example
 *              "/images/otx/industry-dairy.jpg"). Leave it empty ("") and the card shows a plain
 *              panel with the name instead. To add a picture, save the file in public/images/otx/,
 *              put its path here, and add its source and licence to public/images/otx/SOURCES.md.
 *              A 4:3 picture at least 640 pixels wide fills the card without cropping.
 *   - `imageWidths`  leave empty ([]) for a single file. It lists the smaller copies written by
 *              scripts/prepare-otx-images.py beside the picture.
 *   - `alt`    one sentence saying what the picture shows, for readers who cannot see it.
 *   - `link`   the address the card opens in a new tab. Leave it empty ("") and, unless `embed`
 *              is set, the card is not a link.
 *   - `embed`  the page's public link from Metabase (Sharing, then "Create a public link"); it
 *              starts with "https://metabase.lastmileinc.ai/public/dashboard/". When it is set the
 *              card opens a page inside this site (/otx/<name>, for example /otx/khs) that shows
 *              the Metabase page in a frame, and `link` is no longer used. Leave it empty ("") and
 *              the card behaves as `link` says. An ordinary Metabase address cannot be shown in a
 *              frame and asks visitors to sign in; only a public link works here.
 *   - `credit` only where a picture's licence asks for a credit line; it is printed at the foot of the page.
 *
 * `heroImage` is the picture beside the title. While it is empty ("") the hero shows the title
 * block alone, with no empty frame. To add a picture, save it in public/images/otx/ (for example
 * hero.svg or hero.jpg), set `heroImage` to its path ("/images/otx/hero.svg") and `heroImageAlt`
 * to one sentence describing it. The frame is 3:2 and the picture fills it, so a picture made at
 * 1200 x 800 is shown whole.
 *
 * `narrative` is an empty slot. While it is empty nothing is shown. Text placed in it appears
 * above the small print at the foot of the page; leave a blank line between paragraphs.
 */

export type OtxCard = {
  name: string;
  image: string;
  imageWidths: readonly number[];
  alt: string;
  link: string;
  embed: string;
  credit?: string;
};

/** The only addresses shown in a frame: public links of the Last Mile Metabase. Anything else is ignored. */
export const otxEmbedPrefix = "https://metabase.lastmileinc.ai/public/dashboard/";

/** True when the card has a public link that can be shown inside the site. */
export function otxCanFrame(card: OtxCard) {
  return card.embed.startsWith(otxEmbedPrefix) && card.embed.length > otxEmbedPrefix.length;
}

/** The card's in-site address: "Water and Wastewater" is /otx/water-and-wastewater. */
export function otxViewPath(card: OtxCard) {
  return `/otx/${card.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

const pictureWidths = [320, 480, 640] as const;

export const otx = {
  title: "Last Mile OTX",
  expansion: "Operating Technology Exchange",
  introduction: "Machine data from the plant floor, in one standard model. Browse by industry or by equipment maker.",

  /** Hero picture, 3:2 (1200 x 800), for example "/images/otx/hero.svg". Empty: the title block stands alone. */
  heroImage: "",
  heroImageAlt: "",

  /** Empty slot for the Founder's own words about the pages behind this door. Renders nothing while empty. */
  narrative: "",

  trademarkNote: "All product names, logos and brands are the property of their respective owners.",

  companiesTitle: "Companies",
  companies: [
    {
      name: "Larkhollow",
      image: "/images/otx/company-larkhollow.png",
      imageWidths: [],
      alt: "Larkhollow logo",
      link: "https://metabase.lastmileinc.ai/dashboard/41",
      embed: "https://metabase.lastmileinc.ai/public/dashboard/97995439-9c01-4629-a903-57f4617bb129",
    },
  ] satisfies OtxCard[] as OtxCard[],

  industriesTitle: "Industries",
  industries: [
    {
      name: "Automotive",
      image: "/images/otx/industry-automotive.jpg",
      imageWidths: pictureWidths,
      alt: "Car bodies moving down an assembly line between rows of red welding robots, seen from above.",
      link: "",
      embed: "",
    },
    {
      name: "Brewing",
      image: "/images/otx/industry-brewing.jpg",
      imageWidths: [],
      alt: "Polished stainless steel brewing vessels in a brewhouse with a brick wall behind them.",
      link: "https://metabase.lastmileinc.ai/dashboard/34",
      embed: "https://metabase.lastmileinc.ai/public/dashboard/b5d391d6-1ee2-4ff5-8297-024b1ed5e1d9",
    },
    {
      name: "Chemicals",
      image: "/images/otx/industry-chemicals.jpg",
      imageWidths: [],
      alt: "An industrial plant with tall silos and lit process towers beside the water at dusk.",
      link: "",
      embed: "",
    },
    {
      name: "Dairy",
      image: "/images/otx/industry-dairy.jpg",
      imageWidths: pictureWidths,
      alt: "A brown and white dairy cow nuzzling her calf in a green pasture under a blue sky.",
      link: "",
      embed: "",
    },
    {
      name: "Pharmaceuticals",
      image: "/images/otx/industry-pharmaceuticals.jpg",
      imageWidths: [],
      alt: "Illustration of molecular models in glass and gold against a soft blue background.",
      link: "",
      embed: "",
    },
    {
      name: "Water and Wastewater",
      image: "/images/otx/industry-water-and-wastewater.jpg",
      imageWidths: [],
      alt: "Treatment basins and a blue steel walkway at a water treatment works, with tanks on the horizon.",
      link: "",
      embed: "",
    },
  ] satisfies OtxCard[] as OtxCard[],

  oemsTitle: "OEMs",
  oems: [
    {
      name: "Alfa Laval",
      image: "/images/otx/oem-alfa-laval.png",
      imageWidths: [],
      alt: "Alfa Laval logo",
      link: "https://metabase.lastmileinc.ai/dashboard/118",
      embed: "https://metabase.lastmileinc.ai/public/dashboard/a3278087-ec6c-4059-9929-3b45c68ca309",
    },
    {
      name: "GEA",
      image: "/images/otx/oem-gea.png",
      imageWidths: [],
      alt: "GEA logo",
      link: "https://metabase.lastmileinc.ai/dashboard/117",
      embed: "https://metabase.lastmileinc.ai/public/dashboard/007a6105-855c-49a5-8540-3927414bd329",
    },
    {
      name: "KHS",
      image: "",
      imageWidths: [],
      alt: "",
      link: "https://metabase.lastmileinc.ai/dashboard/73",
      embed: "https://metabase.lastmileinc.ai/public/dashboard/07bde980-882b-4b5e-906c-874c92582ab9",
    },
    {
      name: "Krones",
      image: "/images/otx/oem-krones.png",
      imageWidths: [],
      alt: "Krones logo",
      link: "https://metabase.lastmileinc.ai/dashboard/83",
      embed: "https://metabase.lastmileinc.ai/public/dashboard/e8e937c7-d4ba-443d-80c0-8a85b679c01a",
    },
    {
      name: "Sidel",
      image: "",
      imageWidths: [],
      alt: "",
      link: "https://metabase.lastmileinc.ai/dashboard/93",
      embed: "https://metabase.lastmileinc.ai/public/dashboard/18209cdd-40bf-4e8f-b0e6-bf9c37b91a8d",
    },
    {
      name: "SMI",
      image: "",
      imageWidths: [],
      alt: "",
      link: "https://metabase.lastmileinc.ai/dashboard/103",
      embed: "https://metabase.lastmileinc.ai/public/dashboard/669aa076-b879-4580-befe-d6321d00c5e6",
    },
  ] satisfies OtxCard[] as OtxCard[],
};
