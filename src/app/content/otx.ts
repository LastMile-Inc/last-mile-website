/**
 * Last Mile OTX front door (/otx): every word, card, picture and link on the page.
 *
 * The page layout is in src/app/pages/OTXPage.tsx and never needs to change for an edit here.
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
 *   - `link`   the address the card opens. Leave it empty ("") and the card is not a link.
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
  credit?: string;
};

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

  industriesTitle: "Industries",
  industries: [
    {
      name: "Automotive",
      image: "/images/otx/industry-automotive.jpg",
      imageWidths: pictureWidths,
      alt: "Concept illustration of car bodies on a robotic assembly line with a plant worker in the foreground.",
      link: "",
    },
    {
      name: "Brewing",
      image: "/images/otx/industry-brewing.jpg",
      imageWidths: pictureWidths,
      alt: "Glass bottles moving along the conveyors of a filling line, seen from above.",
      link: "https://metabase.lastmileinc.ai/dashboard/34",
    },
    {
      name: "Chemicals",
      image: "",
      imageWidths: [],
      alt: "",
      link: "",
    },
    {
      name: "Dairy",
      image: "",
      imageWidths: [],
      alt: "",
      link: "",
    },
    {
      name: "Pharmaceuticals",
      image: "",
      imageWidths: [],
      alt: "",
      link: "",
    },
    {
      name: "Water and Wastewater",
      image: "/images/otx/industry-water-and-wastewater.jpg",
      imageWidths: pictureWidths,
      alt: "Concept illustration of a plant engineer overlooking the tanks of a water treatment works.",
      link: "",
    },
  ] satisfies OtxCard[] as OtxCard[],

  oemsTitle: "OEMs",
  oems: [
    {
      name: "Alfa Laval",
      image: "/images/otx/oem-alfa-laval.png",
      imageWidths: [],
      alt: "Alfa Laval logo",
      link: "",
    },
    {
      name: "GEA",
      image: "/images/otx/oem-gea.png",
      imageWidths: [],
      alt: "GEA logo",
      link: "",
    },
    {
      name: "KHS",
      image: "",
      imageWidths: [],
      alt: "",
      link: "https://metabase.lastmileinc.ai/dashboard/73",
    },
    {
      name: "Krones",
      image: "/images/otx/oem-krones.png",
      imageWidths: [],
      alt: "Krones logo",
      link: "https://metabase.lastmileinc.ai/dashboard/83",
    },
    {
      name: "Sidel",
      image: "",
      imageWidths: [],
      alt: "",
      link: "https://metabase.lastmileinc.ai/dashboard/93",
    },
    {
      name: "SMI",
      image: "",
      imageWidths: [],
      alt: "",
      link: "https://metabase.lastmileinc.ai/dashboard/103",
    },
  ] satisfies OtxCard[] as OtxCard[],
};
