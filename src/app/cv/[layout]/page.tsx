"use cache";

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CvSheet } from "@/components/cv";
import { Fit } from "@/components/cv/Fit";
import { PrintButton } from "@/components/cv/PrintButton";
import { cvLayouts } from "@/data/cv";
import { profile } from "@/data/profile";
import { findLayout, getCv } from "@/lib/cv";

export async function generateStaticParams() {
  return cvLayouts.map((l) => ({ layout: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cv/[layout]">): Promise<Metadata> {
  const layout = findLayout((await params).layout);
  return { title: `CV (${layout?.name ?? "CV"}) — ${profile.name}` };
}

export default async function CvLayoutPage({ params }: PageProps<"/cv/[layout]">) {
  const layout = findLayout((await params).layout);
  if (!layout) notFound();
  const cv = getCv();
  const index = cvLayouts.findIndex((l) => l.slug === layout.slug);
  const prev = cvLayouts[(index - 1 + cvLayouts.length) % cvLayouts.length];
  const next = cvLayouts[(index + 1) % cvLayouts.length];

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,#2a1840_0%,#0d0914_60%)]">
      <header className="cv-chrome sticky top-0 z-40 border-b border-gold/10 bg-ink/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-8">
          <Link href="/cv" className="shrink-0 text-sm text-mist transition hover:text-gold-soft">
            ← <span className="hidden sm:inline">All designs</span>
          </Link>
          <nav className="flex flex-1 justify-start gap-1 overflow-x-auto sm:justify-center" aria-label="CV designs">
            {cvLayouts.map((l) => {
              const active = l.slug === layout.slug;
              return (
                <Link
                  key={l.slug}
                  href={`/cv/${l.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition ${
                    active ? "bg-gold/15 text-gold-soft ring-1 ring-gold/50" : "text-mist hover:text-ivory"
                  }`}
                >
                  {l.name}
                </Link>
              );
            })}
          </nav>
          <div className="hidden shrink-0 sm:block">
            <PrintButton />
          </div>
        </div>
      </header>

      <main className="cv-page mx-auto max-w-[874px] px-3 py-10 sm:px-10 sm:py-14">
        <div className="cv-chrome mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-[0.65rem] font-semibold tracking-[0.3em] text-gold uppercase">{layout.mood}</p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl">{layout.name}</h1>
          </div>
          <div className="sm:hidden">
            <PrintButton />
          </div>
        </div>

        <div className="cv-shadow shadow-[0_40px_120px_-20px_rgba(0,0,0,.7)]">
          <Fit>
            <CvSheet slug={layout.slug} cv={cv} />
          </Fit>
        </div>

        <nav className="cv-chrome mt-12 flex justify-between gap-4 text-sm" aria-label="Previous and next design">
          <Link href={`/cv/${prev.slug}`} className="text-mist transition hover:text-gold-soft">
            ← {prev.name}
          </Link>
          <Link href={`/cv/${next.slug}`} className="text-mist transition hover:text-gold-soft">
            {next.name} →
          </Link>
        </nav>
      </main>
    </div>
  );
}
