import type { Project } from "./types";

// Array order IS the display order: the pinned Featured Projects scenes use
// `featured` projects in this order, and the archive grid uses the whole list.
//
// CONCURX facts were verified against its source repository and docs
// (architecture.md, README.md, the Maven/compose files and the test suite),
// not just the resume. Resume-only projects stay at resume-level detail —
// no invented metrics, links, dates or features.
export const projects: Project[] = [
  {
    slug: "concurx",
    title: "CONCURX — High-Concurrency Transaction & Inventory Platform",
    name: "CONCURX",
    subtitle: "High-Concurrency Transaction & Inventory Platform",
    pitch:
      "A backend engineering project for reliable inventory reservation and transaction consistency under concurrent requests.",
    description:
      "Limited stock, many simultaneous buyers, no overselling. PostgreSQL decides who gets a unit; Redis and Kafka are deliberately optional. Holds, orders and simulated payments always end in a state that adds up.",
    status:
      "Runs locally with Docker Compose. Payments are simulated — no money moves. Not deployed publicly.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Kafka", "Docker"],
    highlights: [
      "Engineered an inventory reservation platform designed to prevent overselling and maintain data consistency under concurrent requests.",
      "Implemented PostgreSQL-backed transactional workflows and reservation state transitions with reliability-focused error handling.",
      "Recorded 437/437 passing automated backend tests at a development milestone.",
    ],
    caseStudy: {
      overview:
        "CONCURX sells limited stock to many buyers at once without overselling. Customers hold units for exactly five minutes, order them and pay; administrators run products, campaigns, stock and operations from a web app. Payments are simulated by a stand-in provider, so no money moves, and the system runs locally with Docker Compose — it is not deployed publicly.",
      problem:
        "When thousands of buyers ask for the last few units at the same moment, read-then-write logic oversells, confirms the same hold twice, or loses stock when a payment answer arrives late or never. The goal was an engine where the database — not application timing — decides who gets a unit, and where every failure path still ends in a state that adds up.",
      solution:
        "Each reservation is one transaction: it claims an idempotency key, records the hold, and moves stock between pool counters with a conditional update, writing a ledger row in the same SQL statement. PostgreSQL is the only source of truth. Orders and payments end together with their reservation, and events are stored with the change they describe before being relayed to Kafka.",
      architecture: [
        "One Spring Boot application is built into one image and run in three roles: api serves every HTTP request, worker runs the background jobs (opening and closing campaigns, ending due holds, finishing payments and refunds, publishing events, reconciliation), and paysim stands in for a payment provider.",
        "Code is organised into modules — identity, catalog, inventory, campaign, reservation, ordering, messaging, paymentsim and operations — each split into api, application, domain and infrastructure layers. Architecture tests fail the build if code crosses those boundaries.",
        "A React web app, served by a Caddy container, covers both the customer flow and the administration screens.",
      ],
      decisions: [
        {
          title: "The database decides, not the application",
          body: "Stock moves are conditional UPDATE statements that only succeed while the pool still has enough units, so \"sold out\" is a result of the write itself rather than of a stale read. Every pool keeps available + reserved + sold = total and never goes negative.",
        },
        {
          title: "One lock order for every transaction",
          body: "Locks are always taken in the same sequence — idempotency record, campaign, product, reservation, payment, order, then stock pools by ascending ID — so a cycle of waits cannot form. Lock waits stop after 2 seconds and transactions after 5, both surfacing as 503 with Retry-After; a reported deadlock is retried at most twice.",
        },
        {
          title: "Safe repeats with idempotency keys",
          body: "Reserving, paying and adjusting stock require an Idempotency-Key. The key is stored in the same transaction as the change, so sending a request twice counts once, even if the first reply was lost; the same key with a different body is rejected.",
        },
        {
          title: "A ledger the database enforces",
          body: "Every stock change writes exactly one ledger row in the same statement, and database triggers refuse a stock change without its ledger row (and the reverse). A reconciliation job replays the ledger every five minutes, compares it with orders and payments, and reports any difference.",
        },
        {
          title: "Events through a transactional outbox",
          body: "Each change stores its event in the same transaction; a worker publishes them to Kafka at least once. Selling never waits on Kafka, so a broker outage delays notifications and statistics but not sales.",
        },
        {
          title: "Redis helps but never decides",
          body: "Redis holds shared rate-limit buckets (one Lua script refills and takes atomically) and short-lived read copies of campaigns. Reserving never reads a copy — an architecture test fails the build if selling or paying code uses one — and if Redis fails or lies, no sale changes.",
        },
        {
          title: "Admission control per instance",
          body: "Each API instance allows a fixed number of reservation transactions at once (16 by default) so a rush cannot drain its database connections. Others wait up to 250 ms, then get a retryable 503. It protects the instance only; who gets a unit is still decided by PostgreSQL.",
        },
      ],
      implementation: [
        "Reservation flow: claim the idempotency key, read the offer, check that the campaign is open and the per-user limit and stock allow it, insert the reservation and its lifecycle event, and move stock last — because every buyer of one item waits for that single pool row, so holding it for the shortest possible time matters.",
        "Holds end exactly once. The database clock is read after the reservation row is locked, a unique index allows one ending per reservation, and a worker expires overdue holds — a late worker delays the return of units, never the deadline itself.",
        "A reservation is confirmed only by the settlement of a payment — no API route confirms it directly. Late, lost, repeated and contradictory answers from the provider all end either in a purchased unit or a refund; money that arrives too late is refunded and never revives a hold, and an unfinished payment always has a next check.",
        "Campaigns set units aside, open and close on schedule through a worker, and several workers can run at once because they skip rows another worker has locked.",
        "Thirteen Flyway migrations define the schema; an OpenAPI contract is committed and verified by a test; Prometheus metrics, Grafana dashboards and alert rules cover the API and workers.",
      ],
      testing: [
        "437 of 437 backend tests passed at a development milestone: 67 unit tests plus 370 integration tests run against real PostgreSQL, Redis and Kafka through Testcontainers. (A milestone figure, not a permanent guarantee.)",
        "A rush test sends 10,000 concurrent buyers at 100 units and asserts exactly 100 holds and 9,900 sold-out answers, that a refusal leaves no reservation behind, and that the ledger reconciles afterwards. It is repeated 20 times.",
        "Dedicated race and deadlock tests cover reservations and payments; architecture tests enforce module boundaries and \"Redis is never consulted for a sale\".",
        "Scripted drills stop the API, worker, payment provider, Kafka and database during payments to check that nothing is lost, and browser tests run the web app at several screen sizes with accessibility checks.",
      ],
      limits: [
        "Payments are simulated; a confirmed order cannot be refunded or returned.",
        "There is one PostgreSQL server and no automatic failover.",
        "Per-account limits do not stop one person using many accounts.",
        "Load tests share a machine with the application, so throughput figures are not comparable to a separate load generator.",
        "The project has not been deployed publicly.",
      ],
      stack: [
        ["Backend", "Java 21, Spring Boot 4, Spring Data JPA, plain SQL for lock-sensitive paths, Maven"],
        ["Data and messaging", "PostgreSQL 18, Flyway, Redis 8, Kafka 4"],
        ["Frontend", "React, TypeScript, Vite, TanStack Query, Tailwind CSS"],
        ["Quality", "JUnit 5, Testcontainers, ArchUnit, Vitest, Playwright"],
        ["Operations", "Docker, Docker Compose, Caddy, Prometheus, Grafana"],
      ],
    },
    links: [],
    // The repository exists but is private: github.com/adithya9666/concurx
    // returns 404 to visitors who aren't signed in (checked 2026-12-30).
    // Flip `public` to true once it's made public and the button appears.
    repo: { href: "https://github.com/adithya9666/concurx", public: false },
    featured: true,
    flagship: true,
    coverColor: "#7c5cff",
  },
  {
    slug: "careeros",
    title: "CareerOS — Learning, Assessment & Career Growth Platform",
    name: "CareerOS",
    subtitle: "Learning, Assessment & Career Growth Platform",
    pitch:
      "A full-stack platform integrating learning, assessments and career-growth workflows into one application.",
    description:
      "A full-stack application with a React and TypeScript frontend connected through REST APIs to Java and Spring Boot services backed by PostgreSQL.",
    tech: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL"],
    highlights: [
      "Developed a full-stack platform integrating learning, assessments and career-growth workflows into a unified application.",
      "Built frontend features with React and TypeScript, and backend services with Java and Spring Boot on PostgreSQL.",
      "Built REST APIs and connected React frontend workflows with Spring Boot backend services and PostgreSQL data.",
    ],
    caseStudy: {
      overview:
        "CareerOS brings learning, assessments and career-growth workflows together in one application. The React and TypeScript frontend talks to Java and Spring Boot services over REST APIs, with PostgreSQL holding the application data.",
      architecture: [
        "A React and TypeScript frontend calls RESTful APIs exposed by a Java Spring Boot backend, which persists to PostgreSQL.",
      ],
      stack: [
        ["Frontend", "React, TypeScript"],
        ["Backend", "Java, Spring Boot, REST APIs"],
        ["Database", "PostgreSQL"],
      ],
    },
    links: [],
    featured: true,
    coverColor: "#22d3ee",
  },
  {
    slug: "business-websites",
    title: "Business Website Development",
    name: "Business Website Development",
    pitch:
      "Responsive websites built and deployed for real businesses — fitness, fireworks, business and construction.",
    description:
      "Client work, not demos: Fierce Fitness, Eagle Fitness, B FIT, SRI Fireworks and a construction and infrastructure website, built as responsive React and TypeScript sites with Vite.",
    role: "Freelance Web Developer",
    tech: ["React", "TypeScript", "Vite"],
    highlights: [
      "Built responsive websites for fitness and business domains, including Fierce Fitness, Eagle Fitness, B FIT and SRI Fireworks.",
      "Built a website for the construction and infrastructure domain.",
      "Delivered as freelance work for real clients rather than as personal showcase projects.",
    ],
    caseStudy: {
      overview:
        "A set of responsive websites built and deployed as freelance work for real businesses: Fierce Fitness, Eagle Fitness, B FIT, SRI Fireworks, and a construction and infrastructure website.",
      stack: [["Frontend", "React, TypeScript, Vite"]],
    },
    links: [],
    featured: true,
    coverColor: "#34d399",
  },
  {
    slug: "hexapod-walking-robot",
    title: "Hexapod Walking Robot",
    name: "Hexapod Walking Robot",
    pitch:
      "An IoT-based walking robot that uses sensors to detect obstacles and change direction.",
    description:
      "An IoT-based hexapod walking robot. Its IoT sensors detect obstacles and trigger direction changes. Presented at the Rashtrapati Bhavan Youth Skill Expo 2025.",
    tech: ["IoT Sensors"],
    highlights: [
      "Built an IoT-based walking robot that uses IoT sensors for obstacle detection and direction changes.",
      "Presented the project at the Rashtrapati Bhavan Youth Skill Expo 2025.",
    ],
    caseStudy: {
      overview:
        "An IoT-based hexapod walking robot. It uses IoT sensors to detect obstacles in its path and to change direction, and it was presented at the Rashtrapati Bhavan Youth Skill Expo 2025.",
    },
    links: [],
    featured: true,
    coverColor: "#f59e0b",
  },
  {
    slug: "telangana-reels",
    title: "Telangana Reels",
    name: "Telangana Reels",
    pitch:
      "A client website for booking content creators and reel shooters for events and occasions.",
    description:
      "A freelance client project: a responsive booking website connecting clients with content creators and reel shooters for events and occasions, deployed on Vercel.",
    role: "Freelance Web Developer",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Developed and deployed a client website for booking content creators and reel shooters for events and occasions.",
      "Built a responsive web experience and deployed it through Vercel.",
    ],
    caseStudy: {
      overview:
        "A client website for booking content creators and reel shooters for events and occasions, delivered as a freelance project: a responsive web experience deployed through Vercel.",
      stack: [["Frontend", "Next.js, TypeScript, Tailwind CSS"]],
    },
    links: [],
    featured: false,
    coverColor: "#22d3ee",
  },
  {
    slug: "student-check-in-system",
    title: "Student Check-In System",
    name: "Student Check-In System",
    pitch:
      "A student attendance and check-in management system with authentication and real-time data storage.",
    description:
      "A student attendance and check-in management system built with React and Supabase, with authentication, real-time data storage and responsive dashboards.",
    tech: ["React", "Supabase", "JavaScript"],
    highlights: [
      "Developed a student attendance and check-in management system with authentication and real-time data storage using Supabase.",
      "Designed responsive dashboards for managing student records and attendance information.",
    ],
    caseStudy: {
      overview:
        "A student attendance and check-in management system: a React frontend backed by Supabase for authentication and real-time data storage, with responsive dashboards for student records and attendance information.",
      stack: [
        ["Frontend", "React, JavaScript"],
        ["Backend", "Supabase (authentication, real-time storage)"],
      ],
    },
    links: [],
    featured: false,
    coverColor: "#60a5fa",
  },
  {
    slug: "weather-forecasting-application",
    title: "Weather Forecasting Application",
    name: "Weather Forecasting Application",
    pitch: "Real-time, location-based weather forecasts with a dynamic UI.",
    description:
      "A weather forecasting application that integrates weather APIs for real-time forecasts and location-based weather information, with dynamic UI updates.",
    tech: ["JavaScript", "REST APIs"],
    highlights: [
      "Integrated weather APIs to provide real-time forecasts and location-based weather information.",
      "Implemented dynamic UI updates based on live API data.",
    ],
    caseStudy: {
      overview:
        "A weather forecasting application that integrates weather APIs to provide real-time forecasts and location-based weather information, updating the interface dynamically from live API data.",
      stack: [["Frontend", "JavaScript, REST APIs"]],
    },
    links: [],
    featured: false,
    coverColor: "#a78bfa",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
