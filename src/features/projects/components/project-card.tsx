import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/shared/components/ui/badge";
import type { Project } from "../types";
import { Cover } from "./covers";
import { PlayOnView } from "./play-on-view";

interface ProjectCardProps {
  project: Project;
}

/** A featured project: a live miniature of the product above its story. */
export function ProjectCard({ project }: Readonly<ProjectCardProps>) {
  const { name, description, year, tags, repo, url, cover, hint } = project;
  const href = url ?? repo;

  return (
    <PlayOnView className="project-card group relative">
      <article className="card-luxe flex h-full flex-col overflow-hidden p-2">
        {cover && (
          <div
            aria-hidden
            className="relative aspect-[16/10] overflow-hidden rounded-[0.8rem] border border-border/60 [container-type:inline-size]"
          >
            <Cover kind={cover} />
            {hint && (
              <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-black/45 px-2 py-0.5 font-mono text-[10px] text-white/80 backdrop-blur-sm transition-opacity duration-300 play:opacity-0">
                {hint}
              </span>
            )}
          </div>
        )}

        <div className="flex flex-1 flex-col px-3 pt-4 pb-3">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[0.95rem] font-semibold tracking-tight">
              {/* Stretched link: the whole card is the hit target. */}
              <Link
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm transition-colors after:absolute after:inset-0 after:rounded-[1.1rem] after:content-[''] group-hover:text-primary"
              >
                {name}
                <span className="sr-only"> (opens in a new tab)</span>
              </Link>
            </h3>
            <span className="flex items-center gap-2 pt-0.5 font-mono text-xs tabular-nums text-muted-foreground">
              {year}
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              />
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-6 text-muted-foreground text-pretty">
            {description}
          </p>
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-3.5">
            {tags.map((tag) => (
              <li key={tag}>
                <Badge>{tag}</Badge>
              </li>
            ))}
          </ul>
          {url && (
            <Link
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 mt-3 self-start font-mono text-[11px] text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              source ↗<span className="sr-only"> for {name}</span>
            </Link>
          )}
        </div>
      </article>
    </PlayOnView>
  );
}
