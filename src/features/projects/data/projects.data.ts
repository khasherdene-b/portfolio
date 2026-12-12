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
    category: "app",
    name: "diemx-lettery",
    description:
      "New Year letters that open like real ones: hold to break the wax seal, read it typed out, scratch the foil to reveal the wish. Send a link with optional password protection.",
    descriptionMn:
      "Шинэ жилийн захиа бичээд холбоосоор илгээнэ. Хүлээн авагч дугтуйны лацыг дарж нээгээд, захианы төгсгөлд нуугдсан ерөөлийг үрж уншина.",
    hintMn: "Дугтуйн дээр хулганаа аваачаарай",
    detail: {
      en: "The editor previews each page as you write. For short links the browser encrypts the letter before upload. If the service is unavailable, the full letter travels in a longer link.",
      mn: "Захиа бичих явцдаа хүлээн авагчид хэрхэн харагдахыг шалгаж болно. Богино холбоос үүсгэхдээ хөтөч захиаг шифрлэж серверт илгээнэ. Үйлчилгээ тасарвал захиаг бүхэлд нь агуулсан урт холбоос үүсгэнэ.",
    },
    year: 2026,
    tags: ["Next.js 16", "Motion", "Web Crypto"],
    repo: gh("diemx-lettery"),
    cover: "lettery",
    hint: "Hover to open the envelope",
  },
  {
    slug: "diemx-enff",
    category: "app",
    name: "diemx-enff",
    description:
      "English vocabulary trainer for Mongolian speakers. 3,000 words from A1 to C2 on a path ordered by usefulness, a real spaced-repetition scheduler, offline-first with optional sync.",
    descriptionMn:
      "Монгол хэлтэй хүмүүст зориулсан англи үгийн сангийн апп. A1–C2 шатны үгсийг өөрийн хурдаар сурч, сүлжээгүй үед ч давтаж болно.",
    hintMn: "Карт дээр хулганаа аваачаарай",
    detail: {
      en: "A learner’s answers determine when a word comes back. A separate quiz lets them revisit up to ten filtered words without changing the schedule.",
      mn: "Хариултаас нь хамаарч үг бүрийг хэзээ дахин давтахыг тооцдог. Суралцагч үндсэн хуваариа өөрчлөлгүйгээр шүүсэн жагсаалтаасаа арав хүртэлх үгээр өөрийгөө сорьж болно.",
    },
    year: 2026,
    tags: ["Next.js", "IndexedDB", "Supabase", "Drizzle"],
    repo: gh("diemx-enff"),
    cover: "enff",
    hint: "Hover to flip the card",
  },
  {
    slug: "the-agentic-engineering-guide",
    category: "tool",
    name: "The Agentic Engineering Guide",
    description:
      "Claude Code command pipelines that take a task from spec → scope → implement → test → review, driven entirely by files in the repo.",
    descriptionMn:
      "Claude Code ашиглан шаардлагаа тодорхойлохоос эхлээд код бичих, турших, хянах хүртэлх ажлыг алхам бүрээр нь зохион байгуулсан гарын авлага.",
    hintMn: "Дарааллыг харахын тулд хулганаа аваачаарай",
    detail: {
      en: "Each step reads its instructions from files in the repository. The team can review changes to those instructions alongside the code.",
      mn: "Алхам бүрийн зааврыг төслийн файлд хадгалдаг тул багийнхан зааврын өөрчлөлтийг кодтойгоо хамт хянах боломжтой.",
    },
    year: 2026,
    tags: ["Claude Code", "AI tooling", "Workflow"],
    repo: gh("the-agentic-engineering-guide"),
    cover: "agentic",
    hint: "Hover to run the pipeline",
  },
  {
    slug: "portfolio",
    category: "app",
    name: "Portfolio v2",
    description:
      "This site. Server-first Next.js 16 with vertical-slice architecture, React Compiler, and a hand-tuned motion system.",
    descriptionMn:
      "Миний танилцуулга, хийсэн ажлуудыг нэг дороос монгол, англи хэлээр үзэх боломжтой энэ сайт.",
    hintMn: "Картуудын байрлалыг сольж үзээрэй",
    detail: {
      en: "On a desktop the covers respond to a hover. On touch screens they play as you scroll. The command menu also finds projects by technology.",
      mn: "Компьютер дээр хулганаа зурагт ойртуулахад, утсан дээр хуудсыг гүйлгэхэд төсөл бүрийн хөдөлгөөнт жишээ тоглоно. Хайлтын цэснээс ашигласан технологиор нь төсөл олж болно.",
    },
    year: 2026,
    tags: ["Next.js", "React 19", "Tailwind 4"],
    repo: gh("portfolio"),
    url: "https://khasherdene.vercel.app",
    cover: "bento",
    hint: "Hover to reshuffle the grid",
  },
  {
    slug: "dsa-refresher",
    category: "practice",
    name: "DSA Refresher",
    description:
      "Classic data structures and algorithms, re-implemented from scratch in TypeScript.",
    descriptionMn:
      "Өгөгдлийн түгээмэл бүтэц, алгоритмуудыг TypeScript хэлээр эхнээс нь бичиж давтсан дасгалууд.",
    year: 2025,
    tags: ["TypeScript", "Algorithms"],
    repo: gh("dsa-refresher"),
  },
  {
    slug: "freecodecamp-task",
    category: "practice",
    name: "freeCodeCamp Certification",
    description:
      "Algorithm and data-structure tasks completed for the freeCodeCamp JavaScript certification.",
    descriptionMn:
      "freeCodeCamp-ийн JavaScript гэрчилгээ авахдаа бодсон алгоритм, өгөгдлийн бүтцийн бодлогууд.",
    year: 2023,
    tags: ["JavaScript", "Algorithms"],
    repo: gh("freecodecamp-task"),
  },
];
