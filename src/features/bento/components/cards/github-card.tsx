import { ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { GithubIcon } from "@/shared/components/icons";
import { CardBase } from "@/shared/components/ui/card-base";
import { personalInfo } from "@/shared/lib/config";
import { Copy } from "@/shared/lib/language";

export function GithubCard() {
  return (
    <Link
      href={personalInfo.social.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub — my experiments and projects (opens in a new tab)"
      className="block h-full rounded-2xl"
    >
      <CardBase className="group relative flex h-full min-h-40 w-full flex-col justify-between rounded-2xl text-white">
        <span aria-hidden className="absolute inset-0 -z-10">
          <Image
            src="/assets/octocat.jpg"
            alt=""
            fill
            sizes="(min-width: 640px) 336px, 100vw"
            className="object-cover object-center brightness-[0.45] transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-transparent" />
          <span className="absolute inset-0 bg-linear-to-tr from-emerald-950/60 via-transparent to-emerald-500/10 mix-blend-overlay" />
        </span>

        <span className="relative z-10 flex items-start justify-between p-5">
          <span className="flex items-center gap-2">
            <GithubIcon className="size-6" />
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
              <Star className="size-2.5 fill-current" />
              <Copy en="open source" mn="Нээлттэй эх" />
            </span>
          </span>
          <ArrowUpRight className="size-4 text-white/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
        </span>

        <span className="relative z-10 space-y-0.5 p-5 pt-0">
          <span className="block text-sm font-semibold tracking-tight">
            GitHub
          </span>
          <span className="block text-xs text-white/65">
            <Copy en="My experiments &amp; projects" mn="Туршилт, төслүүд" />
          </span>
        </span>
      </CardBase>
    </Link>
  );
}
