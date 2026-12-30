import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { projects, getProjectBySlug } from "@/content/projects";
import { site } from "@/content/site";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  ProjectVisualFrame,
  ReservationLifecycleDiagram,
} from "@/components/projects/ProjectVisual";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const path = `/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.pitch,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: `${project.title} | ${site.name}`,
      description: project.pitch,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${site.name}`,
      description: project.pitch,
    },
  };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed">
          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const study = project.caseStudy;
  const isConcurx = project.slug === "concurx";
  const repoPublic = project.repo?.public ? project.repo : undefined;

  return (
    <>
      <Nav />
      <main id="main" className="flex-1 py-16 md:py-24">
        <Container>
          <Link
            href="/#work"
            className="rounded-sm font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            ← Back to work
          </Link>

          <ProjectVisualFrame
            slug={project.slug}
            color={project.coverColor}
            titled
            className="mt-8 w-full rounded-3xl"
          />

          <div className="mt-10 grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div>
              <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 text-lg text-muted">{project.pitch}</p>
              {project.status ? (
                <p className="mt-5 inline-block rounded-full border border-border px-4 py-1.5 text-sm text-foreground/80">
                  {project.status}
                </p>
              ) : null}

              {study?.overview ? (
                <Section title="Overview">
                  <p className="leading-relaxed text-muted">{study.overview}</p>
                </Section>
              ) : null}

              {study?.problem ? (
                <Section title="The problem">
                  <p className="leading-relaxed text-muted">{study.problem}</p>
                </Section>
              ) : null}

              {study?.solution ? (
                <Section title="The solution">
                  <p className="leading-relaxed text-muted">{study.solution}</p>
                </Section>
              ) : null}

              {study?.architecture ? (
                <Section title="Architecture">
                  <div className="space-y-4 leading-relaxed text-muted">
                    {study.architecture.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {isConcurx ? (
                    <figure className="mt-8 rounded-2xl border border-border bg-surface p-5 md:p-8">
                      <h3 className="font-display text-lg font-medium text-foreground">
                        Reservation lifecycle
                      </h3>
                      <p className="mt-2 text-sm text-muted">
                        A hold is created for exactly five minutes and ends exactly once. The
                        database&apos;s clock decides, and only a payment can confirm it.
                      </p>
                      <div className="mt-6">
                        <ReservationLifecycleDiagram color={project.coverColor} />
                      </div>
                    </figure>
                  ) : null}
                </Section>
              ) : null}

              {study?.decisions ? (
                <Section title="Core engineering decisions">
                  <ol className="space-y-8">
                    {study.decisions.map((decision, index) => (
                      <li key={decision.title} className="flex gap-5">
                        <span className="pt-1 font-mono text-xs text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-medium text-foreground">
                            {decision.title}
                          </h3>
                          <p className="mt-2 leading-relaxed text-muted">{decision.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </Section>
              ) : null}

              {study?.implementation ? (
                <Section title="Implementation highlights">
                  <Bullets items={study.implementation} />
                </Section>
              ) : null}

              {study?.testing ? (
                <Section title="Testing">
                  <Bullets items={study.testing} />
                </Section>
              ) : null}

              {study?.limits ? (
                <Section title="Limits and trade-offs">
                  <Bullets items={study.limits} />
                </Section>
              ) : null}

              {study?.stack ? (
                <Section title="Tech stack">
                  <dl className="divide-y divide-border border-y border-border">
                    {study.stack.map(([label, value]) => (
                      <div key={label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                        <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                          {label}
                        </dt>
                        <dd className="text-foreground">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </Section>
              ) : null}

              {!study?.decisions ? (
                <Section title="Highlights">
                  <Bullets items={project.highlights} />
                </Section>
              ) : null}

              {project.repo && !repoPublic ? (
                <Section title="Source code">
                  <p className="leading-relaxed text-muted">
                    The repository is private at the moment. If you&apos;d like to walk through the
                    code, get in touch.
                  </p>
                  <div className="mt-5">
                    <Button href={`mailto:${site.email}`} variant="secondary">
                      Get in touch
                    </Button>
                  </div>
                </Section>
              ) : null}
            </div>

            <aside className="h-fit space-y-8 border-t border-border pt-6 md:sticky md:top-24 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              {project.role ? (
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">Role</p>
                  <p className="mt-1 text-foreground">{project.role}</p>
                </div>
              ) : null}
              {project.timeframe ? (
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                    Timeframe
                  </p>
                  <p className="mt-1 text-foreground">{project.timeframe}</p>
                </div>
              ) : null}
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">Tech</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>
              {repoPublic || project.links.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {repoPublic ? (
                    <Button
                      href={repoPublic.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                    >
                      View repository
                    </Button>
                  ) : null}
                  {project.links.map((link) => (
                    <Button
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                    >
                      {link.label}
                    </Button>
                  ))}
                </div>
              ) : null}
            </aside>
          </div>
        </Container>
      </main>
      <Footer year={new Date().getFullYear()} />
    </>
  );
}
