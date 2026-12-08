/** Live miniature drawn on a featured project's card. */
export type ProjectCover = "lettery" | "enff" | "agentic" | "bento";

export interface Project {
  /** Stable key; matches the GitHub repo name. */
  slug: string;
  name: string;
  description: string;
  year: number;
  tags: string[];
  repo: string;
  url?: string;
  /** Featured projects get a card with a live cover; the rest go in "Earlier". */
  cover?: ProjectCover;
  /** One short line shown on the cover's caption, e.g. what to try. */
  hint?: string;
}
