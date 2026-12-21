import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router";
import { SEO } from "@/app/components/SEO";
import { otx, otxCanFrame, otxViewPath } from "@/app/content/otx";
import "@/styles/otx-page.css";

/** How the framed Metabase page and this page name each other in height messages. */
const frameId = "otx-view";
const marker = "[iFrameSizer]";
/**
 * The opening message Metabase's frame code expects (iFrame Resizer 4 settings, all at their defaults
 * except that the framed page watches its own width). After it, the framed page stops scrolling
 * inside itself and reports its full height whenever that changes, for example on a change of tab.
 */
const greeting = `${marker}${frameId}:8:false:false:32:true:true:null:bodyOffset:null:null:0:false:child:scroll:false`;

/** Other things the framed page may say in the same format; none of them is a height. */
const notAHeight = new Set(["scrollTo", "scrollToOffset", "inPageLink", "pageInfo", "pageInfoStop", "message", "mouseenter", "mouseleave", "autoResize", "reset", "close"]);

/**
 * Keeps the frame exactly as tall as the page inside it, so the frame never has a scroll bar of its own.
 * Only messages from the framed window itself, at the Metabase address, are read, and only for a height.
 * Until the first height arrives the frame keeps its window-sized height from the stylesheet.
 */
function useFrameHeight(address: string) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const origin = new URL(address).origin;
    let heard = false;
    let attempts = 0;

    const greet = () => frame.current?.contentWindow?.postMessage(greeting, origin);
    const listen = (event: MessageEvent) => {
      if (event.origin !== origin || event.source !== frame.current?.contentWindow || typeof event.data !== "string") return;
      if (!event.data.startsWith(marker)) return;
      // A height message reads "<frame id>:<height>:<width>:<what changed>".
      const [id, tall, , kind] = event.data.slice(marker.length).split(":");
      if (id !== frameId || notAHeight.has(kind)) return;
      const reported = Math.ceil(Number(tall));
      if (!Number.isFinite(reported) || reported < 120) return;
      heard = true;
      setHeight(reported);
    };

    // The framed page never reports a height smaller than the frame it is in. When the window changes width
    // (a phone turned on its side, a resized browser) the frame goes back to its starting height and the
    // framed page is asked to measure again, so a page that became shorter does not leave a gap beneath it.
    let lastWidth = window.innerWidth;
    let settle = 0;
    const remeasure = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      window.clearTimeout(settle);
      setHeight(null);
      settle = window.setTimeout(() => frame.current?.contentWindow?.postMessage(`${marker}reset`, origin), 400);
    };

    window.addEventListener("message", listen);
    window.addEventListener("resize", remeasure);
    // The framed page may finish starting after the frame's own load event, so the greeting is repeated until it answers.
    const timer = window.setInterval(() => {
      attempts += 1;
      if (heard || attempts > 80) window.clearInterval(timer);
      else greet();
    }, 500);
    return () => {
      window.removeEventListener("message", listen);
      window.removeEventListener("resize", remeasure);
      window.clearInterval(timer);
      window.clearTimeout(settle);
    };
  }, [address]);

  return { frame, height };
}

function FramedPage({ address, name }: { address: string; name: string }) {
  const { frame, height } = useFrameHeight(address);
  return (
    <div className="otx-view-frame" style={height ? { height } : undefined}>
      <iframe ref={frame} src={address} title={`${name} data page`} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
    </div>
  );
}

/**
 * One company, industry or maker page of Last Mile OTX, shown inside the site (/otx/<name>).
 * The content is that card's public Metabase link (`embed` in the content file) in a frame, so the
 * visitor keeps the Last Mile header and footer. The framed page carries its own title, so the
 * heading here is for screen readers only. A name with no public link goes back to /otx.
 */
export function OTXViewPage() {
  const { viewSlug } = useParams();
  const card = [...otx.companies, ...otx.industries, ...otx.oems].find((item) => otxViewPath(item) === `/otx/${viewSlug}`);
  if (!card || !otxCanFrame(card)) return <Navigate to="/otx" replace />;

  return (
    <>
      <SEO title={`${card.name} | ${otx.title}`} description={otx.introduction} canonicalPath={otxViewPath(card)} robots="noindex, nofollow" />
      <main id="main" className="lm-otx">
        <section className="otx-view wrap">
          <div className="otx-view-bar">
            <Link className="text-link" to="/otx">
              <ArrowLeft size={16} aria-hidden="true" /> {otx.title}
            </Link>
            <h1 className="otx-view-heading">{card.name}</h1>
          </div>
          <FramedPage key={card.embed} address={card.embed} name={card.name} />
          <p className="otx-small-print">{otx.trademarkNote}</p>
        </section>
      </main>
    </>
  );
}
