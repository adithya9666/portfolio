import type { Achievement } from "./types";

// Sourced from the resume and from facts Adithya confirmed. No invented
// prizes, rankings or selection claims — "participated" / "presented" /
// "anchored" are exactly what happened.
//
// Rendered in the Recognition section (components/sections/Recognition.tsx),
// which excludes `LEETCODE_ACHIEVEMENT_ID` since that item has its own
// dedicated Problem Solving section.
export const LEETCODE_ACHIEVEMENT_ID = "leetcode";

export const achievements: Achievement[] = [
  {
    id: LEETCODE_ACHIEVEMENT_ID,
    description:
      "Solved 250+ problems on LeetCode, strengthening algorithmic problem-solving across core data structures and algorithms.",
  },
  {
    id: "india-innovates-2026",
    description:
      "Participated in India Innovates 2026, representing St. Martin's Engineering College as part of Team Innovaters.",
    year: "2026",
  },
  {
    id: "hexapod-rashtrapati-bhavan",
    description:
      "Presented the Hexapod Walking Robot at the Rashtrapati Bhavan Youth Skill Expo 2025.",
    year: "2025",
  },
  {
    id: "icash-2024",
    description:
      'Presented research paper "Labour Market Prediction Using Machine Learning" at the ICASH 2024 International Conference.',
    year: "2024",
  },
  {
    id: "quantanova-hackathon",
    description:
      "Participated in the Quantanova V1 National-Level 24-Hour Hackathon.",
  },
  {
    id: "event-anchor",
    description: "Anchored a college event in front of an audience of 500+ students.",
  },
];
