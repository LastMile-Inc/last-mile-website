import { Link } from "react-router";
import { SEO } from "@/app/components/SEO";
import { otx, otxCanFrame, otxViewPath, type OtxCard } from "@/app/content/otx";
import "@/styles/otx-page.css";

/** How wide a card picture is drawn: two cards to a row on phones, three on tablets, six on desktop. */
const pictureSizes = "(max-width: 699px) 46vw, (max-width: 1099px) 31vw, 190px";

function CardPicture({ card }: { card: OtxCard }) {
  const image = <img src={card.image} alt={card.alt} loading="lazy" decoding="async" />;
  if (!card.imageWidths.length) return image;
  const base = card.image.replace(/\.[a-z0-9]+$/i, "");
  const sources = (extension: string) => card.imageWidths.map((width) => `${base}-${width}.${extension} ${width}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={sources("avif")} sizes={pictureSizes} />
      <source type="image/webp" srcSet={sources("webp")} sizes={pictureSizes} />
      {image}
    </picture>
  );
}

/**
 * One card: the name at the top, the picture or logo beneath it. The whole card is one link when it has a destination.
 * With a public link (`embed`) the card opens its page inside this site; with only an address (`link`) it opens that
 * address in a new tab; with neither it is a plain card.
 */
function Card({ card, kind }: { card: OtxCard; kind: "picture" | "logo" }) {
  const content = (
    <>
      <h3 className="otx-card-name">{card.name}</h3>
      <div className={`otx-card-media otx-card-media--${card.image ? kind : `name otx-card-media--name-${kind}`}`}>
        {/* Without a picture the area carries the name alone; the heading above already says it to screen readers. */}
        {card.image ? <CardPicture card={card} /> : <span aria-hidden="true">{card.name}</span>}
      </div>
    </>
  );
  return (
    <li>
      {otxCanFrame(card) ? (
        <Link className="otx-card otx-card--link" to={otxViewPath(card)}>
          {content}
        </Link>
      ) : card.link ? (
        <a className="otx-card otx-card--link" href={card.link} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        <div className="otx-card">{content}</div>
      )}
    </li>
  );
}

function CardRow({ id, title, cards, kind }: { id: string; title: string; cards: OtxCard[]; kind: "picture" | "logo" }) {
  // A row with no cards is left out altogether, heading included.
  if (!cards.length) return null;
  return (
    <section className="otx-row wrap" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul className="otx-grid">
        {cards.map((card) => (
          <Card key={card.name} card={card} kind={kind} />
        ))}
      </ul>
    </section>
  );
}

export function OTXPage() {
  const narrative = otx.narrative.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
  const credits = [...otx.companies, ...otx.industries, ...otx.oems].filter((card) => card.credit);
  // The last word of the title takes the accent colour, as on the other page titles.
  const accentStart = otx.title.lastIndexOf(" ") + 1;

  return (
    <>
      <SEO title={otx.title} description={otx.introduction} canonicalPath="/otx" robots="noindex, nofollow" />
      <main id="main" className="lm-otx">
        <section className={otx.heroImage ? "otx-hero otx-hero--picture wrap" : "otx-hero wrap"}>
          <div className="otx-hero-copy">
            <h1>
              {otx.title.slice(0, accentStart)}
              <span>{otx.title.slice(accentStart)}</span>
            </h1>
            <p className="otx-hero-expansion">{otx.expansion}</p>
            <p className="page-lead">{otx.introduction}</p>
          </div>
          {/* The picture frame exists only when the content file names a picture: no empty box. */}
          {otx.heroImage && (
            <div className="otx-hero-picture">
              <img src={otx.heroImage} alt={otx.heroImageAlt} width="1200" height="800" fetchPriority="high" />
            </div>
          )}
        </section>

        <CardRow id="otx-companies" title={otx.companiesTitle} cards={otx.companies} kind="logo" />
        <CardRow id="otx-industries" title={otx.industriesTitle} cards={otx.industries} kind="picture" />
        <CardRow id="otx-oems" title={otx.oemsTitle} cards={otx.oems} kind="logo" />

        <section className="otx-notes wrap">
          {narrative.map((paragraph) => (
            <p className="otx-narrative" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <p className="otx-small-print">{otx.trademarkNote}</p>
          {credits.map((card) => (
            <p className="otx-small-print" key={card.name}>
              {card.name} picture: {card.credit}
            </p>
          ))}
        </section>
      </main>
    </>
  );
}
