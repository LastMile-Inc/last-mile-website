import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { X } from "lucide-react";
import type { ProductView, ProductViewImage } from "@/app/content/productViews";
import { trackEvent } from "@/app/lib/analytics";
import "@/styles/product-view-gallery.css";

export type ProductViewGalleryItem = { view: ProductView; caption: string };

type ProductViewGalleryProps = {
  items: readonly ProductViewGalleryItem[];
  /** `sizes` for the small images in the row. */
  sizes: string;
};

function srcSet(image: ProductViewImage, extension: "avif" | "webp") {
  return image.widths.map((width) => `${image.basePath}-${width}.${extension} ${width}w`).join(", ");
}

/**
 * Product views side by side at one size, each with a centred caption. Selecting an image opens it
 * at its full delivered resolution in a centred modal over a blurred page. There is no badge or
 * label on the images; the pointer changes over them. Escape, the close button, or a click
 * anywhere closes the modal.
 *
 * Every item shows its main image at every screen width (no phone crop), so the images always match.
 */
export function ProductViewGallery({ items, sizes }: ProductViewGalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<ProductViewGalleryItem | null>(null);
  const published = items.filter((item) => item.view.published);

  const show = (item: ProductViewGalleryItem) => {
    setOpen(item);
    dialog.current?.showModal();
    trackEvent("product_view_select", { view: item.view.id, placement: "full_size" });
  };
  const close = (event?: MouseEvent) => {
    event?.stopPropagation();
    dialog.current?.close();
  };

  return (
    <>
      <div className="lm-gallery">
        {published.map((item) => {
          const { image } = item.view;
          return (
            <figure key={item.view.id} className="lm-gallery-item">
              <button
                type="button"
                className="lm-gallery-open"
                aria-haspopup="dialog"
                aria-label={`${item.view.label}: open at full size`}
                style={{ "--lm-gallery-aspect": `${image.width} / ${image.height}` } as CSSProperties}
                onClick={() => show(item)}
              >
                <picture>
                  <source type="image/avif" srcSet={srcSet(image, "avif")} sizes={sizes} />
                  <source type="image/webp" srcSet={srcSet(image, "webp")} sizes={sizes} />
                  <img src={`${image.basePath}.jpg`} alt={item.view.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
                </picture>
              </button>
              <figcaption>{item.caption}</figcaption>
            </figure>
          );
        })}
      </div>

      <dialog ref={dialog} className="lm-gallery-dialog" aria-label={open?.view.label} onClose={() => setOpen(null)} onClick={() => close()}>
        {open && (
          <>
            <picture>
              <source type="image/avif" srcSet={`${open.view.image.basePath}-${open.view.image.width}.avif`} />
              <source type="image/webp" srcSet={`${open.view.image.basePath}-${open.view.image.width}.webp`} />
              <img
                src={`${open.view.image.basePath}.jpg`}
                alt={open.view.alt}
                width={open.view.image.width}
                height={open.view.image.height}
                style={{ maxWidth: `min(94vw, ${open.view.image.width}px)` }}
              />
            </picture>
            <button type="button" className="lm-gallery-close" aria-label="Close" onClick={close}>
              <X size={18} aria-hidden="true" />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
