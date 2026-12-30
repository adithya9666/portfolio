import type { ReactNode } from "react";

// Original technical diagrams for each project — drawn from what each project
// actually is, never screenshots or mock dashboards of features that were
// never built. CONCURX's diagrams mirror its architecture documentation;
// every other diagram only draws what the resume states.
//
// Everything is plain SVG with explicit arrowheads (no <marker>/<defs>, so a
// diagram renders correctly even when an identical copy of it sits inside a
// `display: none` container elsewhere on the page — the Featured Projects
// stage and fallback both render every project).

const FONT = "var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const LINE = "rgba(244,244,246,0.34)";
const NODE_STROKE = "rgba(244,244,246,0.22)";
const NODE_FILL = "rgba(244,244,246,0.045)";
const FOREGROUND = "#f4f4f6";
const MUTED = "#9a9aa6";

type Tone = "default" | "primary" | "optional";

function Node({
  x,
  y,
  w,
  h,
  title,
  sub,
  tone = "default",
  color,
  titleSize = 20,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  tone?: Tone;
  color: string;
  titleSize?: number;
}) {
  const primary = tone === "primary";
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill={primary ? `${color}26` : NODE_FILL}
        stroke={primary ? color : NODE_STROKE}
        strokeWidth={primary ? 1.75 : 1.25}
        strokeDasharray={tone === "optional" ? "6 5" : undefined}
      />
      <text
        x={x + w / 2}
        y={y + (sub ? h * 0.45 : h * 0.6)}
        textAnchor="middle"
        fontFamily={FONT}
        fontSize={titleSize}
        fontWeight={600}
        fill={FOREGROUND}
      >
        {title}
      </text>
      {sub ? (
        <text
          x={x + w / 2}
          y={y + h * 0.78}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={13}
          fill={MUTED}
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function head(x: number, y: number, angle: number) {
  const size = 9;
  const spread = 0.45;
  const p = (a: number) =>
    `${(x - size * Math.cos(a)).toFixed(1)},${(y - size * Math.sin(a)).toFixed(1)}`;
  return `M${x},${y} L${p(angle - spread)} L${p(angle + spread)} Z`;
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
  dashed,
  both,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed?: boolean;
  both?: boolean;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  return (
    <g stroke={LINE} fill={LINE} strokeWidth={1.5}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray={dashed ? "6 5" : undefined} />
      <path d={head(x2, y2, angle)} stroke="none" />
      {both ? <path d={head(x1, y1, angle + Math.PI)} stroke="none" /> : null}
    </g>
  );
}

function Caption({ x, y, children, anchor = "start" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={MONO} fontSize={13} fill={MUTED}>
      {children}
    </text>
  );
}

// ---- Per-project diagrams (all share a 640 x 360 viewBox) -----------------

function ConcurxDiagram({ c }: { c: string }) {
  return (
    <>
      <Node x={24} y={44} w={140} h={60} title="Web app" sub="React" color={c} />
      <Node x={250} y={44} w={140} h={60} title="api" sub="HTTP requests" color={c} />
      <Node x={476} y={44} w={140} h={60} title="paysim" sub="simulator" color={c} />
      <Node x={224} y={196} w={192} h={72} title="PostgreSQL" sub="source of truth" tone="primary" color={c} />
      <Node x={476} y={196} w={140} h={60} title="worker" sub="background jobs" color={c} />
      <Node x={476} y={292} w={140} h={48} title="Kafka" sub="events" tone="optional" color={c} />
      <Node x={24} y={196} w={140} h={60} title="Redis" sub="limits · caches" tone="optional" color={c} />
      <Arrow x1={164} y1={74} x2={250} y2={74} />
      <Arrow x1={390} y1={74} x2={476} y2={74} both />
      <Arrow x1={320} y1={104} x2={320} y2={196} />
      <Arrow x1={476} y1={226} x2={416} y2={226} />
      <Arrow x1={546} y1={196} x2={546} y2={104} />
      <Arrow x1={546} y1={256} x2={546} y2={292} dashed />
      <Arrow x1={282} y1={104} x2={112} y2={196} dashed />
      <Caption x={24} y={322}>available + reserved + sold = total</Caption>
    </>
  );
}

function CareerOsDiagram({ c }: { c: string }) {
  return (
    <>
      <Node x={14} y={104} w={132} h={80} title="React" sub="TypeScript" color={c} />
      <Node x={170} y={104} w={132} h={80} title="REST APIs" color={c} />
      <Node x={326} y={104} w={132} h={80} title="Spring Boot" sub="Java" tone="primary" color={c} titleSize={18} />
      <Node x={482} y={104} w={132} h={80} title="PostgreSQL" color={c} titleSize={18} />
      <Arrow x1={146} y1={144} x2={170} y2={144} both />
      <Arrow x1={302} y1={144} x2={326} y2={144} both />
      <Arrow x1={458} y1={144} x2={482} y2={144} both />
      <Caption x={320} y={238} anchor="middle">Workflows in one application</Caption>
      <Node x={28} y={256} w={170} h={44} title="Learning" color={c} titleSize={16} />
      <Node x={235} y={256} w={170} h={44} title="Assessments" color={c} titleSize={16} />
      <Node x={442} y={256} w={170} h={44} title="Career growth" color={c} titleSize={16} />
    </>
  );
}

function BusinessSitesDiagram({ c }: { c: string }) {
  return (
    <>
      <Caption x={24} y={34}>Client websites</Caption>
      <Node x={24} y={52} w={292} h={62} title="Fierce Fitness" color={c} />
      <Node x={324} y={52} w={292} h={62} title="Eagle Fitness" color={c} />
      <Node x={24} y={130} w={292} h={62} title="B FIT" color={c} />
      <Node x={324} y={130} w={292} h={62} title="SRI Fireworks" color={c} />
      <Node x={24} y={208} w={592} h={62} title="Construction & infrastructure" tone="primary" color={c} />
      <Caption x={24} y={322}>React · TypeScript · Vite</Caption>
    </>
  );
}

function HexapodDiagram({ c }: { c: string }) {
  const leg = { stroke: LINE, strokeWidth: 4, strokeLinecap: "round" as const };
  return (
    <>
      {/* Top-down hexapod schematic: body, six legs, sensing arcs. */}
      <g>
        <line x1={140} y1={130} x2={92} y2={104} {...leg} />
        <line x1={136} y1={182} x2={78} y2={182} {...leg} />
        <line x1={140} y1={234} x2={92} y2={260} {...leg} />
        <line x1={204} y1={130} x2={252} y2={104} {...leg} />
        <line x1={208} y1={182} x2={266} y2={182} {...leg} />
        <line x1={204} y1={234} x2={252} y2={260} {...leg} />
        <ellipse cx={172} cy={182} rx={36} ry={74} fill={`${c}26`} stroke={c} strokeWidth={1.75} />
        <circle cx={172} cy={120} r={7} fill={c} />
        <path d="M140,92 Q172,64 204,92" fill="none" stroke={c} strokeWidth={2} strokeDasharray="5 5" />
        <path d="M122,76 Q172,34 222,76" fill="none" stroke={c} strokeWidth={2} strokeDasharray="5 5" opacity={0.6} />
      </g>
      <Node x={370} y={78} w={246} h={72} title="IoT sensors" sub="detect obstacles" tone="primary" color={c} />
      <Node x={370} y={206} w={246} h={72} title="Direction change" sub="steers around the obstacle" color={c} />
      <Arrow x1={493} y1={150} x2={493} y2={206} />
      <Caption x={24} y={330}>Presented at the Rashtrapati Bhavan Youth Skill Expo 2025</Caption>
    </>
  );
}

function CheckInDiagram({ c }: { c: string }) {
  return (
    <>
      <Node x={60} y={136} w={210} h={84} title="React app" sub="responsive dashboards" color={c} />
      <Node x={370} y={136} w={210} h={84} title="Supabase" sub="auth · real-time data" tone="primary" color={c} />
      <Arrow x1={270} y1={178} x2={370} y2={178} both />
      <Caption x={320} y={278} anchor="middle">Attendance and student records</Caption>
    </>
  );
}

function WeatherDiagram({ c }: { c: string }) {
  return (
    <>
      <Node x={24} y={130} w={170} h={80} title="Location" sub="where you are" color={c} />
      <Node x={235} y={130} w={170} h={80} title="Weather APIs" sub="live forecasts" tone="primary" color={c} />
      <Node x={446} y={130} w={170} h={80} title="Dynamic UI" sub="updates from API" color={c} titleSize={19} />
      <Arrow x1={194} y1={170} x2={235} y2={170} />
      <Arrow x1={405} y1={170} x2={446} y2={170} />
    </>
  );
}

function TelanganaReelsDiagram({ c }: { c: string }) {
  return (
    <>
      <Node x={24} y={120} w={170} h={80} title="Clients" color={c} />
      <Node x={235} y={120} w={170} h={80} title="Booking site" sub="events & occasions" tone="primary" color={c} />
      <Node x={446} y={120} w={170} h={80} title="Creators" sub="& reel shooters" color={c} />
      <Arrow x1={194} y1={160} x2={235} y2={160} />
      <Arrow x1={405} y1={160} x2={446} y2={160} />
      <Caption x={320} y={268} anchor="middle">Responsive · deployed on Vercel</Caption>
    </>
  );
}

const diagrams: Record<string, { Diagram: (props: { c: string }) => ReactNode; label: string }> = {
  concurx: {
    Diagram: ConcurxDiagram,
    label:
      "CONCURX architecture: a React web app calls the api role; the api, worker and simulated payment provider roles share PostgreSQL as the source of truth, with optional Redis and Kafka.",
  },
  careeros: {
    Diagram: CareerOsDiagram,
    label: "CareerOS stack: React and TypeScript, REST APIs, Java Spring Boot, PostgreSQL.",
  },
  "business-websites": {
    Diagram: BusinessSitesDiagram,
    label:
      "Client websites built with React, TypeScript and Vite: Fierce Fitness, Eagle Fitness, B FIT, SRI Fireworks and a construction and infrastructure site.",
  },
  "hexapod-walking-robot": {
    Diagram: HexapodDiagram,
    label:
      "Hexapod walking robot: IoT sensors detect obstacles and the robot changes direction.",
  },
  "student-check-in-system": {
    Diagram: CheckInDiagram,
    label: "Student Check-In System: a React app backed by Supabase for authentication and real-time data.",
  },
  "weather-forecasting-application": {
    Diagram: WeatherDiagram,
    label: "Weather application: location, weather APIs, and a dynamically updating interface.",
  },
  "telangana-reels": {
    Diagram: TelanganaReelsDiagram,
    label: "Telangana Reels: a booking website connecting clients with content creators and reel shooters.",
  },
};

export function projectVisualLabel(slug: string) {
  return diagrams[slug]?.label ?? "";
}

// The diagram itself. Decorative by default (cards and scenes sit next to a
// text title); pass `titled` on the case-study page to expose it to screen
// readers as an image.
export function ProjectVisual({
  slug,
  color,
  titled = false,
}: {
  slug: string;
  color: string;
  titled?: boolean;
}) {
  const entry = diagrams[slug];
  if (!entry) return null;
  const { Diagram, label } = entry;
  return (
    <svg
      viewBox="0 0 640 360"
      className="project-visual block h-full w-full"
      role={titled ? "img" : undefined}
      aria-label={titled ? label : undefined}
      aria-hidden={titled ? undefined : true}
      focusable="false"
    >
      <Diagram c={color} />
    </svg>
  );
}

// The diagram on the project's own tinted surface. `className` carries the
// shape/animation hooks (`scene-image`, `project-image`, `project-card-image`)
// and the aspect/rounding utilities.
export function ProjectVisualFrame({
  slug,
  color,
  className = "",
  titled = false,
}: {
  slug: string;
  color: string;
  className?: string;
  titled?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, ${color}33, ${color}0d), var(--surface)`,
        border: `1px solid ${color}44`,
        aspectRatio: "16 / 9",
      }}
    >
      <ProjectVisual slug={slug} color={color} titled={titled} />
    </div>
  );
}

// CONCURX reservation lifecycle (from its architecture docs): a hold is
// created PENDING for exactly five minutes and ends exactly once.
export function ReservationLifecycleDiagram({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 640 260"
      className="block h-auto w-full"
      role="img"
      aria-label="Reservation lifecycle: a PENDING hold, held for five minutes, becomes CONFIRMED when a payment arrives, CANCELLED by the customer or with the campaign, or EXPIRED at the deadline."
      focusable="false"
    >
      <Node x={24} y={95} w={170} h={70} title="PENDING" sub="held for 5 minutes" tone="primary" color={color} />
      <Node x={420} y={22} w={196} h={58} title="CONFIRMED" sub="payment arrives" color={color} />
      <Node x={420} y={101} w={196} h={58} title="CANCELLED" sub="customer or campaign" color={color} />
      <Node x={420} y={180} w={196} h={58} title="EXPIRED" sub="deadline reached" color={color} />
      <Arrow x1={194} y1={118} x2={420} y2={51} />
      <Arrow x1={194} y1={130} x2={420} y2={130} />
      <Arrow x1={194} y1={142} x2={420} y2={209} />
    </svg>
  );
}
