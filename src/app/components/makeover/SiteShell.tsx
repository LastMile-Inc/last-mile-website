import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X, Phone, Users, MessageSquare, Activity } from "lucide-react";
import { trackEvent } from "@/app/lib/analytics";
import "@/styles/shared-chrome.css";

/** Internal review chrome stays off customer-facing pages unless ?review=1 is set. */
const routesWithoutReviewChrome = new Set([
  "/",
  "/platform",
  "/infinit-signal",
  "/singularity",
  "/infinit-flow",
  "/infinit-control",
  "/how-it-works",
  "/industries",
  "/why-last-mile",
  "/our-service",
  "/about",
  "/demo",
  "/private-beta",
  "/resources",
  "/resources/industrial-concepts",
  "/resources/industrial-concepts/operational-outcome-thread",
  "/resources/industrial-concepts/industrial-ai",
  "/resources/industrial-concepts/uns-and-ssom",
  "/ecosystem",
  "/signal-to-action",
  "/company/newsroom",
  "/contact",
  "/otx",
]);

function useShowReviewChrome() {
  const { pathname, search } = useLocation();
  // The OTX industry and maker pages (/otx/<name>) are customer-facing, like /otx itself.
  const customerFacing = routesWithoutReviewChrome.has(pathname) || pathname.startsWith("/otx/");
  return !customerFacing || new URLSearchParams(search).get("review") === "1";
}

const platformProducts = [
  { name: "Infinit-Signal", href: "/infinit-signal", summary: "Reliable data from your existing systems" },
  { name: "Singularity", href: "/singularity", summary: "Understand your equipment in context" },
  { name: "Infinit-Flow", href: "/infinit-flow", summary: "Keep work moving across teams and systems" },
  { name: "Infinit-Control", href: "/infinit-control", summary: "See what needs attention and what changed" },
] as const;

const primaryNavigation = [
  ["How it works", "/how-it-works"],
  ["Industries", "/industries"],
  ["Why Last Mile", "/why-last-mile"],
] as const;

export function Brand() {
  return (
    <a className="brand" href="/" aria-label="Last Mile home">
      <img src="/last-mile-logo-hd.png" alt="" width="57" height="34" />
      <span>LAST MILE</span>
    </a>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [platformMenuOpen, setPlatformMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const submenuItemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const closeTimeoutRef = useRef<number | null>(null);
  const showReviewChrome = useShowReviewChrome();

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleDropdownMouseEnter = () => {
    clearCloseTimeout();
    setPlatformMenuOpen(true);
  };

  const handleDropdownMouseLeave = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = window.setTimeout(() => {
      setPlatformMenuOpen(false);
    }, 180);
  };

  const isPlatformRoute =
    pathname === "/platform" ||
    platformProducts.some((product) => pathname === product.href);

  useEffect(() => {
    clearCloseTimeout();
    setOpen(false);
    setPlatformMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => clearCloseTimeout();
  }, []);

  useEffect(() => {
    if (!open && !platformMenuOpen) return;
    const closeOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (open && !headerRef.current?.contains(target)) {
        setOpen(false);
      }
      if (platformMenuOpen && !dropdownRef.current?.contains(target)) {
        setPlatformMenuOpen(false);
      }
    };
    const closeEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (platformMenuOpen) {
          setPlatformMenuOpen(false);
          dropdownButtonRef.current?.focus();
        }
        if (open) {
          setOpen(false);
          menuRef.current?.focus();
        }
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeEscape);
    };
  }, [open, platformMenuOpen]);

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setPlatformMenuOpen(true);
      window.requestAnimationFrame(() => submenuItemRefs.current[0]?.focus());
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setPlatformMenuOpen(true);
      window.requestAnimationFrame(() =>
        submenuItemRefs.current[platformProducts.length - 1]?.focus()
      );
    }
  };

  const handleSubmenuKeyDown = (
    event: React.KeyboardEvent<HTMLAnchorElement>,
    index: number
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = (index + 1) % platformProducts.length;
      submenuItemRefs.current[next]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prev = (index - 1 + platformProducts.length) % platformProducts.length;
      submenuItemRefs.current[prev]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      submenuItemRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      submenuItemRefs.current[platformProducts.length - 1]?.focus();
    }
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {showReviewChrome && (
        <div className="concept-bar">
          <span>LAST MILE / WEBSITE CONCEPT</span>
          <span>Team design review</span>
        </div>
      )}
      <header className="header" ref={headerRef}>
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <a
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Home
          </a>
          <div
            className="nav-dropdown"
            ref={dropdownRef}
            onMouseEnter={handleDropdownMouseEnter}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <a
              href="/platform"
              aria-current={pathname === "/platform" ? "page" : undefined}
              style={
                isPlatformRoute && pathname !== "/platform"
                  ? { color: "var(--lm-blue-dark)" }
                  : undefined
              }
            >
              Platform
            </a>
            <button
              ref={dropdownButtonRef}
              type="button"
              className="nav-dropdown-trigger"
              aria-label="Platform products menu"
              aria-haspopup="menu"
              aria-expanded={platformMenuOpen}
              aria-controls="platform-submenu"
              onClick={() => {
                clearCloseTimeout();
                setPlatformMenuOpen((prev) => !prev);
              }}
              onKeyDown={handleTriggerKeyDown}
            >
              <ChevronDown size={15} aria-hidden="true" />
            </button>
            {platformMenuOpen && (
              <div
                id="platform-submenu"
                className="platform-submenu"
                role="menu"
                aria-label="Platform products"
              >
                {platformProducts.map((product, index) => (
                  <a
                    key={product.href}
                    ref={(el) => {
                      submenuItemRefs.current[index] = el;
                    }}
                    href={product.href}
                    role="menuitem"
                    aria-current={pathname === product.href ? "page" : undefined}
                    onClick={() => setPlatformMenuOpen(false)}
                    onKeyDown={(e) => handleSubmenuKeyDown(e, index)}
                  >
                    {product.name}
                    <span>{product.summary}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
          {primaryNavigation.map(([name, href]) => (
            <a
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <a
          className="button button-small header-demo"
          href="/demo"
          onClick={() =>
            trackEvent("cta_demo_click", {
              placement: "header",
              destination: "/demo",
            })
          }
        >
          Request a demo <ArrowUpRight size={16} />
        </a>
        <button
          ref={menuRef}
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        {open && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            <a
              href="/"
              onClick={() => setOpen(false)}
              aria-current={pathname === "/" ? "page" : undefined}
            >
              Home
              <ArrowUpRight size={18} />
            </a>
            <a
              href="/platform"
              onClick={() => setOpen(false)}
              aria-current={pathname === "/platform" ? "page" : undefined}
            >
              Platform
              <ArrowUpRight size={18} />
            </a>
            <span className="mobile-nav-group-label">Platform products</span>
            {platformProducts.map((product) => (
              <a
                key={product.href}
                href={product.href}
                className="mobile-nav-sublink"
                onClick={() => setOpen(false)}
                aria-current={pathname === product.href ? "page" : undefined}
              >
                <span className="mobile-nav-sublink-copy">
                  <strong>{product.name}</strong>
                  <span>{product.summary}</span>
                </span>
                <ArrowUpRight size={16} />
              </a>
            ))}
            {primaryNavigation.map(([name, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
              >
                {name}
                <ArrowUpRight size={18} />
              </a>
            ))}
            <a
              href="/demo"
              onClick={() => setOpen(false)}
              aria-current={pathname === "/demo" ? "page" : undefined}
            >
              Request a demo
              <ArrowUpRight size={18} />
            </a>
          </nav>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  const showReviewChrome = useShowReviewChrome();
  return (
    <>
      <footer className="site-footer wrap">
        <div className="footer-top">
          <div className="footer-brand">
            {/* The logo, large and centred in the open space, with the header's wordmark beneath it. */}
            <a className="brand brand-stacked" href="/" aria-label="Last Mile home">
              <img src="/last-mile-logo-hd.png" alt="" width="710" height="426" loading="lazy" />
              <span>LAST MILE</span>
            </a>
          </div>
          <div className="footer-links">
            <div>
              <span>PLATFORM</span>
              <a href="/platform">Platform overview</a>
              <a href="/infinit-signal">Infinit-Signal</a>
              <a href="/singularity">Singularity</a>
              <a href="/infinit-flow">Infinit-Flow</a>
              <a href="/infinit-control">Infinit-Control</a>
            </div>
            <div>
              <span>EXPLORE</span>
              <a href="/how-it-works">How it works</a>
              <a href="/industries">Industries</a>
              <a href="/why-last-mile">Why Last Mile</a>
              <a href="/resources">Resources</a>
            </div>
            <div>
              <span>MEET LAST MILE</span>
              <a href="/our-service">Our service</a>
              <a href="/about">About</a>
              <a href="/private-beta">Private beta</a>
              <a href="/contact">Contact</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Last Mile, Inc.</span>
          <p className="service-motto"><span>Good Service Remembers...</span>Great Service Anticipates.</p>
        </div>
      </footer>
      {showReviewChrome && (
        <div className="review-note wrap">
          <span>DESIGN REVIEW</span>
          <p>
            Click a Screenshot Placeholder for its image brief. Demo and beta
            inquiries use the existing contact integration. Development review
            mode does not send requests.
          </p>
        </div>
      )}
    </>
  );
}

export function ServiceTeaser() {
  return (
    <section
      className="service-teaser wrap"
      aria-labelledby="service-heading"
    >
      <div className="service-teaser-title">
        <p className="eyebrow">THE PEOPLE BEHIND THE PLATFORM</p>
        <h2 id="service-heading">
          Good Service Remembers...
          <br />
          <span>Great Service Anticipates.</span>
        </h2>
        <p>
          We are re-defining what it means to serve enterprise platform
          customers. You should feel known, supported, and one step ahead.
          That’s the relationship we’re building into Last Mile from day one.
        </p>
        <a className="text-link" href="/our-service">
          Explore our service approach <ArrowRight size={18} />
        </a>
      </div>
      <div className="service-teaser-details">
        <div>
          <Users />
          <h3>People who know you.</h3>
          <p>
            Named Cloud Operations engineers who get to know your team and
            operating priorities.
          </p>
        </div>
        <div>
          <MessageSquare />
          <h3>A direct line, both ways.</h3>
          <p>Built-in chat connects your team with our operations team.</p>
        </div>
        <div>
          <Phone />
          <h3>We make the first call.</h3>
          <p>
            When our internal Last Mile platform health checks flag an issue,
            WE REACH OUT DIRECTLY to your designated teams. What software
            vendor or supplier does that? Last Mile does!
          </p>
        </div>
      </div>
    </section>
  );
}

export function ServiceNote({
  beta = false,
  title,
  text,
}: {
  beta?: boolean;
  title?: string;
  text?: string;
}) {
  return (
    <aside className="service-note">
      <Activity size={24} />
      <div>
        <h3>
          {title ??
            (beta
              ? "A close working relationship, from the start."
              : "Get to know the people behind the platform.")}
        </h3>
        <p>
          {text ??
            (beta
              ? "Named engineers, direct conversations, and proactive follow-through are part of the service experience we’re building."
              : "Ask us how named engineers, built-in chat, and proactive outreach will support your team.")}
        </p>
        <a className="text-link" href="/our-service">
          Our service promise <ArrowRight size={16} />
        </a>
      </div>
    </aside>
  );
}

export function PageIntro({
  label,
  title,
  accent,
  description,
  children,
  homeTitle = false,
}: {
  label: string;
  title: string;
  accent?: string;
  description: string;
  children?: React.ReactNode;
  /** Sets the heading exactly like the Home hero: two lines at the same size, the second in blue. */
  homeTitle?: boolean;
}) {
  return (
    <section className={homeTitle ? "page-intro page-intro--home-title wrap" : "page-intro wrap"}>
      <p className="eyebrow">{label}</p>
      <h1>
        {title}
        {accent && (
          <>
            <br />
            <span>{accent}</span>
          </>
        )}
      </h1>
      <p className="page-lead">{description}</p>
      {children}
    </section>
  );
}

export function ClosingCTA({
  title = "Let’s talk about your last mile.",
  text = "Bring us one operating challenge. We’ll explore what a complete response could look like.",
  beta = false,
}: {
  title?: string;
  text?: string;
  beta?: boolean;
}) {
  return (
    <section className="closing route-closing wrap">
      <div>
        <p className="eyebrow">LET’S GO THE LAST MILE</p>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <a
        className="button closing-button"
        href={beta ? "/private-beta" : "/demo"}
      >
        {beta ? "Explore the private beta" : "Request a demo"}
        <ArrowUpRight size={21} />
      </a>
    </section>
  );
}
