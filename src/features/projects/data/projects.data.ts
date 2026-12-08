import { personalInfo } from "@/shared/lib/config";
import type { Project } from "../types";

const gh = (repo: string) => `${personalInfo.social.github}/${repo}`;

/**
 * Curated, newest first. Give an entry a `cover` to feature it as a card;
 * entries without one are listed under "Earlier".
 */
export const PROJECTS: Project[] = [
  {
    slug: "diemx-lettery",
    name: "diemx-lettery",
    description:
      "New Year letters that open like real ones: hold to break the wax seal, read it typed out, scratch the foil to reveal the wish. The letter is encrypted inside the link itself — no server ever sees it.",
    year: 2026,
    tags: ["Next.js 16", "Motion", "Web Crypto"],
    repo: gh("diemx-lettery"),
    cover: "lettery",
    hint: "Hover to open the envelope",
  },
  {
    slug: "diemx-enff",
    name: "diemx-enff",
    description:
      "English vocabulary trainer for Mongolian speakers. 3,000 words from A1 to C2 on a path ordered by usefulness, a real spaced-repetition scheduler, offline-first with optional sync.",
    year: 2026,
    tags: ["Next.js", "IndexedDB", "Supabase", "Drizzle"],
    repo: gh("diemx-enff"),
    cover: "enff",
    hint: "Hover to flip the card",
  },
  {
    slug: "the-agentic-engineering-guide",
    name: "The Agentic Engineering Guide",
    description:
      "Claude Code command pipelines that take a task from spec → scope → implement → test → review, driven entirely by files in the repo.",
    year: 2026,
    tags: ["Claude Code", "AI tooling", "Workflow"],
    repo: gh("the-agentic-engineering-guide"),
    cover: "agentic",
    hint: "Hover to run the pipeline",
  },
  {
    slug: "portfolio",
    name: "Portfolio v2",
    description:
      "This site. Server-first Next.js 16 with vertical-slice architecture, React Compiler, and a hand-tuned motion system.",
    year: 2026,
    tags: ["Next.js", "React 19", "Tailwind 4"],
    repo: gh("portfolio"),
    url: "https://khasherdene.vercel.app",
    cover: "bento",
    hint: "Hover to reshuffle the grid",
  },
  {
    slug: "dsa-refresher",
    name: "DSA Refresher",
    description:
      "Classic data structures and algorithms, re-implemented from scratch in TypeScript.",
    year: 2025,
    tags: ["TypeScript", "Algorithms"],
    repo: gh("dsa-refresher"),
  },
  {
    slug: "freecodecamp-task",
    name: "freeCodeCamp Certification",
    description:
      "Algorithm and data-structure tasks completed for the freeCodeCamp JavaScript certification.",
    year: 2023,
    tags: ["JavaScript", "Algorithms"],
    repo: gh("freecodecamp-task"),
  },
];
