"use client";

import { ArrowUpRight } from "lucide-react";
import { CommandMenu } from "@/features/command-menu";
import { ThemeSwitcher } from "@/features/theme/components/switcher";
import { personalInfo } from "@/shared/lib/config";
import { useLanguage } from "@/shared/lib/language";
import { cn } from "@/shared/lib/utils";
import { useScrolled } from "../hooks/use-scrolled";
import { Nav } from "./nav";
import { SectionNav } from "./section-nav";

export function Header() {
  const { mn, toggle } = useLanguage();
  const scrolled = useScrolled();

  return (
    <header
      className={cn(
        "sticky top-3 z-40 -mx-3 mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-3 py-2 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300",
        scrolled
          ? "border-border/70 bg-background/70 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent",
      )}
    >
      <Nav />
      <div className="order-last flex w-full items-center justify-between gap-2 border-t border-border/60 pt-1 md:order-none md:ml-auto md:w-auto md:border-0 md:pt-0">
        <SectionNav />
        <a
          className="inline-flex min-h-10 items-center gap-1 rounded-lg px-2 text-xs font-medium text-primary hover:bg-accent md:hidden"
          href={personalInfo.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          {mn ? "Холбогдох" : "LinkedIn"}{" "}
          <ArrowUpRight className="size-3.5" aria-hidden />
        </a>
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={toggle}
          aria-label={mn ? "Switch to English" : "Монгол хэлээр үзэх"}
          lang={mn ? "en" : "mn"}
          className="h-9 min-w-9 rounded-lg border border-border bg-card/60 font-mono text-xs font-semibold hover:border-primary/60"
        >
          {mn ? "EN" : "МН"}
        </button>
        <CommandMenu />
        <ThemeSwitcher />
      </div>
    </header>
  );
}
