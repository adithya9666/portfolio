import type { ExperienceEntry } from "./types";

// Oldest first — the homepage timeline reads top to bottom, and /resume
// reverses it. Facts come from the resume and from details Adithya confirmed.
//
// Ideactra Technologies: title and dates confirmed by Adithya (Software
// Engineer Intern, December 2026 – Present). The description states only the
// one confirmed contribution — no testing, release or production claims.
export const experience: ExperienceEntry[] = [
  {
    id: "ssc",
    kind: "education",
    range: "2020 — 2021",
    title: "SSC — CGPA 10.0",
    org: "Mary Mediatrix High School",
    description: "Secondary School Certificate.",
    journey: false,
  },
  {
    id: "intermediate",
    kind: "education",
    range: "2021 — 2023",
    title: "Intermediate (MPC) — 93.9%",
    org: "NRI Junior College",
    description: "Mathematics, Physics, Chemistry.",
    journey: false,
  },
  {
    id: "btech",
    kind: "education",
    range: "2023 — 2027",
    title: "B.Tech in Information Technology — CGPA 7.8",
    org: "St. Martin's Engineering College",
    description:
      "Core computer science coursework: data structures and algorithms, object-oriented programming and relational databases.",
  },
  {
    id: "uls-technologies",
    kind: "internship",
    range: "2024",
    title: "Java & IT Industry Application Intern",
    org: "ULS Technologies",
    description:
      "Practical exposure to Java programming and industry-oriented software development workflows. Applied core Java concepts while learning how applications are built.",
  },
  {
    id: "freelance-web",
    kind: "freelance",
    title: "Freelance Web Developer",
    org: "Client projects",
    description:
      "Developed and deployed responsive websites for real businesses across fitness, business, fireworks and construction and infrastructure — including Telangana Reels, a booking site for content creators and reel shooters.",
  },
  {
    id: "student-tribe",
    kind: "internship",
    range: "March 2026",
    title: "AI Image Annotation Intern",
    org: "Student Tribe / Colosseum CQ Solutions Pvt. Ltd. · Remote",
    description:
      "Worked on AI image annotation tasks involving structured visual data labeling and annotation quality, helping prepare accurately labeled image data for AI-related workflows.",
  },
  {
    id: "ideactra",
    kind: "internship",
    range: "December 2026 — Present",
    title: "Software Engineer Intern",
    org: "Ideactra Technologies",
    description:
      "Working on a real application with a React frontend and a Java / Spring Boot backend. Implemented persistent dismissal of network recommendations, covering frontend API integration and backend persistence.",
  },
];
