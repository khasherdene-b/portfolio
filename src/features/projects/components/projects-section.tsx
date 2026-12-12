"use client";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/shared/components/ui/reveal";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { personalInfo } from "@/shared/lib/config";
import { Copy, useLanguage } from "@/shared/lib/language";
import { cn } from "@/shared/lib/utils";
import { PROJECTS } from "../data/projects.data";
import { ProjectCard } from "./project-card";
import { ProjectRow } from "./project-row";

const categories = [
  { id: "all", mn: "Бүгд", en: "All" },
  { id: "app", mn: "Веб апп", en: "Web apps" },
  { id: "tool", mn: "Гарын авлага", en: "Guides" },
  { id: "practice", mn: "Дасгал", en: "Exercises" },
] as const;

export function ProjectsSection() {
  const { mn } = useLanguage();
  const [filter, setFilter] =
    useState<(typeof categories)[number]["id"]>("all");
  const visible = PROJECTS.filter(
    (p) => filter === "all" || p.category === filter,
  );
  const featured = visible.filter((p) => p.cover);
  const earlier = visible.filter((p) => !p.cover);
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mt-20 scroll-mt-24"
    >
      <SectionHeading
        id="work-heading"
        index="02"
        title={<Copy en="Selected work" mn="Онцлох төслүүд" />}
        action={
          <Link
            href={`${personalInfo.social.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            <Copy en="All repos ↗" mn="Бүх төсөл ↗" />
          </Link>
        }
      />
      <fieldset
        className="mb-5 flex flex-wrap items-center gap-1.5"
        aria-label={mn ? "Төслийн төрлөөр шүүх" : "Filter by project type"}
      >
        {categories.map((category) => (
          <button
            type="button"
            key={category.id}
            aria-pressed={filter === category.id}
            onClick={() => setFilter(category.id)}
            className={cn(
              "min-h-10 rounded-full border px-3 text-xs font-medium transition-colors",
              filter === category.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card/60 hover:border-primary/60",
            )}
          >
            {mn ? category.mn : category.en}
          </button>
        ))}
        <span
          className="ml-auto px-1 text-xs text-muted-foreground tabular-nums"
          role="status"
        >
          {visible.length}{" "}
          {mn ? "төсөл" : visible.length === 1 ? "project" : "projects"}
        </span>
      </fieldset>
      {featured.length > 0 && (
        <Reveal>
          <ul
            className={cn(
              "grid grid-cols-1 gap-3",
              featured.length > 1 && "sm:grid-cols-2",
            )}
          >
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </ul>
        </Reveal>
      )}

      {earlier.length > 0 && (
        <Reveal className={featured.length ? "mt-12" : undefined}>
          <h3 className="mb-2 px-3 text-sm font-medium text-muted-foreground sm:px-4">
            {filter === "all" ? (
              <Copy en="Earlier" mn="Өмнөх төслүүд" />
            ) : (
              <Copy en="Exercises" mn="Дасгал ажлууд" />
            )}
          </h3>
          <ul className="divide-y divide-border/60">
            {earlier.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </ul>
        </Reveal>
      )}
    </section>
  );
}
