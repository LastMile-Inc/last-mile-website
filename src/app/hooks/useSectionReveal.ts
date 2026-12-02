import { useEffect } from "react";

/** The blocks that slide in: the direct children of every section after the first on a page. */
export const sectionBlocks = "#main > section:not(:first-of-type) > *";

/**
 * Slides each section's content up into place the first time it scrolls into view.
 *
 * `selector` names the blocks to reveal, normally the direct children of each section, so a
 * section's own background and dividing rule stay still while its content arrives. Blocks in the
 * same section follow one another by a short delay. `page` is the current address: the blocks
 * are found again whenever it changes, waiting for a page that is still loading.
 *
 * Safety: the hidden starting state is applied here, never by the stylesheet alone, so content is
 * always visible without JavaScript. Only blocks below the visible part of the page are hidden.
 * A block is shown as soon as its top is at or above the bottom of the window, so nothing can be
 * skipped by a jump to an anchor. Nothing moves for readers who ask for reduced motion.
 * Uses the shared `.lm-reveal` / `.is-visible` styles in last-mile-system.css.
 */
export function useSectionReveal(selector: string, page: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fold = () => window.innerHeight * 0.92;
    let waiting: HTMLElement[] = [];
    const prepared: HTMLElement[] = [];
    let frame = 0;

    const check = () => {
      frame = 0;
      waiting = waiting.filter((block) => {
        if (block.isConnected && block.getBoundingClientRect().top > fold()) return true;
        block.classList.add("is-visible");
        return false;
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    /** Hides the blocks that are still below the window. Returns false until the page has rendered. */
    const prepare = () => {
      const blocks = [...document.querySelectorAll<HTMLElement>(selector)];
      if (!blocks.length) return false;
      for (const block of blocks) {
        if (block.getBoundingClientRect().top <= fold()) continue;
        const position = block.parentElement ? [...block.parentElement.children].indexOf(block) : 0;
        block.classList.add("lm-reveal");
        block.style.setProperty("--reveal-delay", `${Math.min(position, 3) * 110}ms`);
        waiting.push(block);
        prepared.push(block);
      }
      return true;
    };

    // Pages load on demand, so the sections may not exist yet when the address changes.
    let pageWatcher: MutationObserver | undefined;
    if (!prepare()) {
      pageWatcher = new MutationObserver(() => {
        if (prepare()) pageWatcher?.disconnect();
      });
      pageWatcher.observe(document.body, { childList: true, subtree: true });
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      pageWatcher?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      for (const block of prepared) {
        block.classList.remove("lm-reveal", "is-visible");
        block.style.removeProperty("--reveal-delay");
      }
    };
  }, [selector, page]);
}
