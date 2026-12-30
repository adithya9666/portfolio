import type { SkillCategory } from "./types";

// Categories and items from the current resume's Technical Skills section.
// Redis, Kafka, Maven and JUnit are additionally listed because they are
// implemented in CONCURX (verified in its source: Redis rate limits and read
// caches, Kafka event relay, Maven build, JUnit 5 tests).
//
// IMPORTANT: Skills.tsx pairs these 1:1, by index, with its hand-tuned
// ORBIT_NODES angles. Adding or removing a category means updating that array
// (and re-checking card overlap) too.
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    items: ["Java", "JavaScript", "TypeScript", "Python", "C", "SQL"],
  },
  {
    id: "backend",
    label: "Backend",
    // Order keeps the orbit card at three badge rows (see Skills.tsx).
    items: ["Java", "Spring Boot", "REST APIs", "Hibernate", "Spring Data JPA", "Kafka"],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "databases",
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "Supabase", "Redis"],
  },
  {
    id: "tools",
    label: "Tools",
    items: ["Git", "GitHub", "Docker", "Docker Compose", "Maven", "JUnit"],
  },
  {
    id: "computer-science",
    label: "Computer Science",
    items: ["Data Structures & Algorithms", "OOP", "DBMS"],
  },
];
