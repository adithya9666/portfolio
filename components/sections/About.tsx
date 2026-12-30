"use client";

import { useLayoutEffect, useRef } from "react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { gsap } from "@/lib/motion/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { duration, ease, opacity, reveal, desktopBreakpoint } from "@/lib/motion/tokens";

// Copy covers only verified facts: the CONCURX design (see content/projects.ts
// for the source of each claim), the React + Spring Boot work (CareerOS and
// the current Ideactra internship), the freelance client sites, and the
// LeetCode count.
const copy = [
  "I'm a Java backend and full-stack developer. What interests me most is the part of a system that has to keep working when conditions get difficult: concurrent requests, retries, late or lost responses, and partial failures.",
  "CONCURX is the clearest example. It's an inventory reservation platform in Java 21 and Spring Boot where PostgreSQL transactions, a fixed lock order and idempotency keys keep stock consistent — tested with 10,000 concurrent buyers competing for 100 units. On the product side I build React and TypeScript interfaces over Spring Boot services, in CareerOS and in the application I'm working on at Ideactra Technologies.",
  "I've also built and deployed websites for real businesses as a freelancer, and I keep my fundamentals sharp with 250+ LeetCode problems.",
];

const capabilities = [
  {
    title: "Reliable backends",
    body: "Transactions, locking, idempotency and failure handling with Java, Spring Boot and PostgreSQL.",
  },
  {
    title: "Full-stack delivery",
    body: "React, TypeScript and Next.js interfaces connected to REST APIs and Spring Boot services.",
  },
  {
    title: "Real-world projects",
    body: "Client websites across fitness, fireworks, business and construction, deployed for real businesses.",
  },
  {
    title: "Problem solving",
    body: "250+ LeetCode problems, with a foundation in data structures, algorithms, OOP and DBMS.",
  },
];

const facts = [
  { label: "Focus", value: "Java Backend / Full-Stack" },
  { label: "Based in", value: site.location },
  { label: "Education", value: "B.Tech IT · CGPA 7.8" },
  { label: "College", value: "St. Martin's Engineering College, 2023 — 2027" },
];

export function About() {
  const reducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const copyParagraphs = Array.from(section.querySelectorAll(".about-copy-body > p"));
    const points = Array.from(section.querySelectorAll(".about-point"));
    const rules = Array.from(section.querySelectorAll(".about-rule"));
    const factItems = Array.from(section.querySelectorAll(".about-fact"));

    // Owned by this effect run only — reverted exactly once, from this
    // effect's own cleanup below (never from inside one of its own
    // condition callbacks — see the note in Hero.tsx for why that recurses).
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const allTargets = [
        eyebrowRef.current,
        headingRef.current,
        ...copyParagraphs,
        ...points,
        ...rules,
        ...factItems,
      ].filter(Boolean);

      if (reducedMotion) {
        // Everything renders in its final, static state.
        gsap.set(allTargets, { clearProps: "all" });
        return;
      }

      mm.add(
        {
          isDesktop: `(min-width: ${desktopBreakpoint}px)`,
          isMobile: `(max-width: ${desktopBreakpoint - 1}px)`,
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };
          const y = isDesktop ? reveal.distance : reveal.distanceSmall;

          // --- Intro: eyebrow, heading, then the copy, staggered. ---
          gsap.set(eyebrowRef.current, { opacity: opacity.hidden, y: reveal.distanceSmall });
          gsap.set(headingRef.current, { opacity: opacity.hidden, y });
          gsap.set(copyParagraphs, { opacity: opacity.hidden, y });

          gsap
            .timeline({
              defaults: { ease: ease.expoOut },
              scrollTrigger: {
                trigger: section.querySelector(".about-copy"),
                start: "top 85%",
                toggleActions: "play none none none",
              },
            })
            .to(eyebrowRef.current, { opacity: opacity.visible, y: 0, duration: duration.fast })
            .to(headingRef.current, { opacity: opacity.visible, y: 0, duration: duration.base }, "-=0.2")
            .to(
              copyParagraphs,
              { opacity: opacity.visible, y: 0, duration: duration.base, stagger: 0.12 },
              "-=0.25",
            );

          // --- Capabilities: each row settles in while its hairline rule
          // draws left to right, one after another. ---
          points.forEach((point, i) => {
            const rule = rules[i];
            gsap.set(point, { opacity: opacity.hidden, y: reveal.distanceSmall });
            gsap.set(rule, { scaleX: 0, transformOrigin: "left center" });
            gsap
              .timeline({
                defaults: { ease: ease.expoOut },
                scrollTrigger: { trigger: point, start: "top 88%", toggleActions: "play none none none" },
              })
              .to(rule, { scaleX: 1, duration: duration.slow }, 0)
              .to(point, { opacity: opacity.visible, y: 0, duration: duration.base }, 0.08);
          });

          // --- Facts strip last, quietly. ---
          gsap.set(factItems, { opacity: opacity.hidden, y: reveal.distanceSmall });
          gsap.to(factItems, {
            opacity: opacity.visible,
            y: 0,
            duration: duration.base,
            ease: ease.expoOut,
            stagger: 0.08,
            scrollTrigger: {
              trigger: section.querySelector(".about-facts"),
              start: "top 92%",
              toggleActions: "play none none none",
            },
          });

          // --- Desktop only: the whole section rises and settles into place
          // as it enters, scrubbed to the region where Hero compresses out.
          // It targets the outer `section` only, never the children the
          // timelines above own, so the two never fight over a property. ---
          if (isDesktop) {
            gsap.set(section, { opacity: opacity.dim, y: 40, scale: 0.96 });
            gsap.to(section, {
              opacity: opacity.visible,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "top 20%",
                scrub: true,
              },
            });
          }
          // No cleanup returned here: gsap.matchMedia() already auto-kills
          // every tween/ScrollTrigger created synchronously in this callback
          // when the query stops matching, or when mm.revert() below runs.
        },
      );
    }, section);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="about-section scroll-mt-16 py-24 md:py-32"
    >
      <Container>
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-24">
          <div className="about-copy">
            <p
              ref={eyebrowRef}
              className="font-mono text-xs uppercase tracking-[0.2em] text-accent"
            >
              About
            </p>
            <h2
              ref={headingRef}
              className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl"
            >
              Engineering for what happens under real conditions.
            </h2>
            <div className="about-copy-body mt-8 max-w-xl space-y-5 text-base text-muted md:text-lg">
              {copy.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <ol className="about-points lg:pt-10">
            {capabilities.map((item, index) => (
              <li key={item.title} className="about-point relative py-7">
                <span
                  aria-hidden
                  className="about-rule absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent/60 via-border to-border"
                />
                <div className="flex gap-5">
                  <span className="font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-muted">{item.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <dl className="about-facts mt-16 grid gap-x-10 gap-y-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="about-fact">
              <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
