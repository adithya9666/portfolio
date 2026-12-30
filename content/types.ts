export type SkillCategory = {
  id: string;
  label: string;
  items: string[];
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

// One engineering decision, shown as a titled paragraph in a case study.
export type CaseStudyDecision = {
  title: string;
  body: string;
};

// Case-study sections. Every field is optional: the case-study page renders
// only the sections a project actually has verified content for.
export type CaseStudy = {
  overview?: string;
  problem?: string;
  solution?: string;
  // Prose that sits next to the architecture diagram.
  architecture?: string[];
  decisions?: CaseStudyDecision[];
  implementation?: string[];
  testing?: string[];
  // Honest limits and trade-offs — part of the engineering story.
  limits?: string[];
  // Stack detail beyond the badge list, as [label, value] rows.
  stack?: [string, string][];
};

export type Project = {
  slug: string;
  // Full title (case-study heading, SEO, resume).
  title: string;
  // Short name and optional descriptor for compact surfaces (cards, scenes).
  name: string;
  subtitle?: string;
  // Short line for cards, the fallback list and SEO.
  pitch: string;
  // Two or three sentences for the pinned Featured Projects scene.
  description: string;
  // Left undefined where the resume doesn't state it — do not backfill with guesses.
  role?: string;
  timeframe?: string;
  // Honest one-line status (e.g. "Runs locally; not deployed").
  status?: string;
  tech: string[];
  highlights: string[];
  caseStudy?: CaseStudy;
  // Live demo / external links. Only verified, publicly reachable URLs.
  links: ProjectLink[];
  // Source repository. Rendered as a button only when `public` is true, so a
  // private repository never shows up as a dead link on the site.
  repo?: { href: string; public: boolean };
  // Pinned cinematic section: the featured projects, in array order.
  featured: boolean;
  // The one project that leads the archive grid at double width.
  flagship?: boolean;
  coverColor: string;
};

export type ExperienceKind = "education" | "internship" | "freelance";

export type ExperienceEntry = {
  id: string;
  kind: ExperienceKind;
  // Left undefined where the source doesn't state a date range.
  range?: string;
  title: string;
  org: string;
  description: string;
  // Shown on the homepage timeline. Entries with `false` still appear on /resume.
  journey?: boolean;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  year?: string;
};

export type Achievement = {
  id: string;
  description: string;
  year?: string;
};
