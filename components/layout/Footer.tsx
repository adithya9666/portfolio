"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { gsap } from "@/lib/motion/gsap";
import { revealOnScroll } from "@/lib/motion/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { duration, reveal } from "@/lib/motion/tokens";

// .footer-text is added here purely for targeting (no equivalent existed
// before) — content and structure are otherwise byte-for-byte unchanged.
// There's no separate closing visual/detail element to sequence after the
// text (just the copyright line and the existing top border), so this is
// intentionally the quietest reveal on the site: a single short, small-
// distance fade — no multi-stage timeline needed.
// `year` is the server-rendered value. useSyncExternalStore renders it during
// SSR and hydration (so server and client always agree) and then switches to
// the visitor's current year if it differs — a static page can outlive the
// year it was built in. A bare `new Date().getFullYear()` in the render would
// cause a hydration mismatch when the year rolls over between build and visit.
const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();

export function Footer({ year: serverYear }: { year: number }) {
  const year = useSyncExternalStore(subscribe, currentYear, () => serverYear);
  const reducedMotion = useReducedMotion();
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const text = footer.querySelector(".footer-text");

    const ctx = gsap.context(() => {
      if (!text) return;

      if (reducedMotion) {
        gsap.set(text, { clearProps: "all" });
        return;
      }

      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      // Smaller than any distance Contact uses — this is the quietest
      // reveal on the site, on purpose.
      const y = isDesktop ? reveal.distanceSmall * 0.5 : reveal.distanceSmall * 0.35;

      revealOnScroll(text, { y, duration: duration.fast });
    }, footer);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer
      ref={footerRef}
      className="contact-footer border-t border-border/60 py-10"
    >
      <Container>
        <div className="footer-text flex flex-col items-center gap-4 text-sm text-muted">
          <nav aria-label="Social and resume" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="rounded-sm transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {social.label}
              </a>
            ))}
            <Link
              href="/resume"
              className="rounded-sm transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Resume
            </Link>
          </nav>
          <p>
            © {year} {site.name}. Built with Next.js &amp; Tailwind.
          </p>
        </div>
      </Container>
    </footer>
  );
}
