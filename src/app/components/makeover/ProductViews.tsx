import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { audienceCaptions, type ProductView, type ProductViewImage } from "@/app/content/productViews";
import { trackEvent } from "@/app/lib/analytics";
import "@/styles/product-views.css";

const defaultSizes = "(max-width: 1150px) calc(100vw - 74px), 1326px";

/** Width at or below which a view's phone crop replaces the main image. Matches product-views.css. */
const phoneCrop = "(max-width: 900px)";

function srcSet(image: ProductViewImage, extension: "avif" | "webp") {
  return image.widths.map((width) => `${image.basePath}-${width}.${extension} ${width}w`).join(", ");
}

/** A phone crop is never drawn wider than half its own pixels, so it stays sharp on a 2x screen. */
function phoneMaxWidth(image: ProductViewImage) {
  return Math.round(image.width / 2);
}

function ViewPicture({ view, sizes, priority = false }: { view: ProductView; sizes: string; priority?: boolean }) {
  const { image, mobileImage } = view;
  const phoneSizes = mobileImage ? `min(calc(100vw - 40px), ${phoneMaxWidth(mobileImage)}px)` : undefined;
  return (
    <picture>
      {mobileImage && <source media={phoneCrop} type="image/avif" srcSet={srcSet(mobileImage, "avif")} sizes={phoneSizes} />}
      {mobileImage && <source media={phoneCrop} type="image/webp" srcSet={srcSet(mobileImage, "webp")} sizes={phoneSizes} />}
      <source type="image/avif" srcSet={srcSet(image, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(image, "webp")} sizes={sizes} />
      <img
        src={`${image.basePath}.jpg`}
        alt={view.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}

type ProductViewFigureProps = {
  view: ProductView;
  /** Overrides the view's default caption. Pass null for no caption. */
  caption?: string | null;
  /** Set for a screenshot visible on first paint. Everything else is lazy-loaded. */
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Shows the "Example operating data" line. Pass false where the page or group already states it once. */
  showAudience?: boolean;
  /** Reserves the image's space without requesting it. Used for explorer views not yet selected. */
  deferImage?: boolean;
};

/** One product crop in a plain frame, with an optional caption and the example-data line. Not interactive. */
export function ProductViewFigure({ view, caption, priority = false, sizes = defaultSizes, className, showAudience = true, deferImage = false }: ProductViewFigureProps) {
  if (!view.published) return null;
  const captionText = caption === undefined ? view.caption : caption;
  const { image, mobileImage } = view;
  const style = {
    "--lm-shot-aspect": `${image.width} / ${image.height}`,
    "--lm-shot-max": view.maxDisplayWidth ? `${view.maxDisplayWidth}px` : undefined,
    "--lm-shot-aspect-phone": mobileImage ? `${mobileImage.width} / ${mobileImage.height}` : undefined,
    "--lm-shot-max-phone": mobileImage ? `${phoneMaxWidth(mobileImage)}px` : undefined,
  } as CSSProperties;

  return (
    <figure className={["lm-shot", className].filter(Boolean).join(" ")} data-audience={view.audience} style={style}>
      <div className="lm-shot-frame">{!deferImage && <ViewPicture view={view} sizes={sizes} priority={priority} />}</div>
      {(captionText || showAudience) && (
        <figcaption className="lm-shot-captions">
          {captionText && <span className="lm-shot-caption">{captionText}</span>}
          {showAudience && <span className="lm-shot-audience">{audienceCaptions[view.audience]}</span>}
        </figcaption>
      )}
    </figure>
  );
}

type ProductViewExplorerProps = {
  views: readonly ProductView[];
  /** Accessible name for the selector group. */
  label: string;
  /** Optional visible line above the selectors, such as an audience designation. */
  groupLabel?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Shows the "Example operating data" line once beneath the group. */
  showAudience?: boolean;
};

/**
 * Selectable screenshots, one shown at a time. Unpublished views are left out.
 * Selection is manual: arrow keys move focus between selectors, and Enter,
 * Space or a click chooses one. Nothing rotates on its own.
 *
 * Every view's copy and figure share one grid cell, so the largest reserves the
 * space and nothing below moves when the selection changes. A view's image is
 * requested the first time it is selected.
 */
export function ProductViewExplorer({ views, label, groupLabel, priority = false, sizes, className, showAudience = true }: ProductViewExplorerProps) {
  const published = views.filter((view) => view.published);
  const [selectedId, setSelectedId] = useState(published[0]?.id);
  const [seenIds, setSeenIds] = useState<readonly string[]>(published[0] ? [published[0].id] : []);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();

  if (!published.length) return null;
  const active = published.find((view) => view.id === selectedId) ?? published[0];
  const hasCopy = published.some((view) => view.heading || view.description);
  const tabId = (view: ProductView) => `${baseId}-tab-${view.id}`;
  const panelId = `${baseId}-panel`;

  const select = (view: ProductView) => {
    if (view.id === active.id) return;
    setSelectedId(view.id);
    setSeenIds((seen) => (seen.includes(view.id) ? seen : [...seen, view.id]));
    trackEvent("product_view_select", { view: view.id });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "Enter" || event.key === " ") {
      // Handled here as well as by the button's own click so the choice does not depend on how the key press is delivered.
      event.preventDefault();
      select(published[index]);
      return;
    }
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % published.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + published.length) % published.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = published.length - 1;
    if (next !== null) {
      event.preventDefault();
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className={["lm-shot-explorer", className].filter(Boolean).join(" ")}>
      {groupLabel && <p className="lm-shot-group-label">{groupLabel}</p>}
      {published.length > 1 && (
        <div className="lm-shot-tabs" role="tablist" aria-label={label}>
          {published.map((view, index) => {
            const selected = view.id === active.id;
            return (
              <button
                key={view.id}
                ref={(element) => { tabRefs.current[index] = element; }}
                type="button"
                role="tab"
                id={tabId(view)}
                className="lm-shot-tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onKeyDown={(event) => onKeyDown(event, index)}
                onClick={() => select(view)}
              >
                {view.label}
              </button>
            );
          })}
        </div>
      )}
      <div
        className="lm-shot-panel"
        id={panelId}
        role={published.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={published.length > 1 ? tabId(active) : undefined}
      >
        {hasCopy && (
          <div className="lm-shot-stack lm-shot-copy-stack">
            {published.map((view) => {
              const current = view.id === active.id;
              return (
                <div key={view.id} className="lm-shot-copy" data-current={current} aria-hidden={current ? undefined : true}>
                  {view.heading && <h3>{view.heading}</h3>}
                  {view.description && <p>{view.description}</p>}
                </div>
              );
            })}
          </div>
        )}
        <div className="lm-shot-stack">
          {published.map((view, index) => {
            const current = view.id === active.id;
            return (
              <div key={view.id} className="lm-shot-stack-item" data-current={current} aria-hidden={current ? undefined : true}>
                <ProductViewFigure
                  view={view}
                  caption={hasCopy ? null : undefined}
                  priority={priority && index === 0}
                  sizes={sizes}
                  showAudience={false}
                  deferImage={!seenIds.includes(view.id)}
                />
              </div>
            );
          })}
        </div>
        {showAudience && <p className="lm-shot-audience lm-shot-group-audience">{audienceCaptions[active.audience]}</p>}
      </div>
    </div>
  );
}
