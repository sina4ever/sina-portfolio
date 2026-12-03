import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fa";
import { categoryLabels, projects, statusLabels } from "@/content/projects";
import type { ProjectCategory } from "@/content/types";
import { sectionIds } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid, type ProjectCardData } from "./ProjectGrid";

export function Projects({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const cards: ProjectCardData[] = projects.map((p, i) => ({
    slug: p.slug,
    sheet: `P-${String(i + 1).padStart(2, "0")}`,
    title: p.title[lang],
    summary: p.summary[lang],
    category: p.category,
    status: p.status,
    statusLabel: statusLabels[p.status][lang],
    year: p.year,
    stack: p.stack,
    liveUrl: p.liveUrl,
    sourceUrl: p.sourceUrl,
    accent: p.accent,
    featured: Boolean(p.featured),
  }));

  const categories = (Object.keys(categoryLabels) as ProjectCategory[]).map((key) => ({
    key,
    label: categoryLabels[key][lang],
  }));

  return (
    <section className="section" id={sectionIds.projects} aria-labelledby={`${sectionIds.projects}-title`}>
      <div className="container">
        <SectionHeading
          id={`${sectionIds.projects}-title`}
          sheet={dict.projects.sheet}
          title={dict.projects.title}
          intro={dict.projects.intro}
        />
        <ProjectGrid
          lang={lang}
          cards={cards}
          categories={categories}
          labels={{
            all: dict.projects.all,
            live: dict.projects.live,
            source: dict.projects.source,
            sourcePrivate: dict.projects.sourcePrivate,
            details: dict.projects.details,
            filterLabel: dict.projects.filterLabel,
            empty: dict.projects.empty,
          }}
        />
      </div>
    </section>
  );
}
