import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { categoryLabels, getProject, projects, statusLabels } from "@/content/projects";
import { sectionIds } from "@/lib/site";
import styles from "./page.module.css";

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) return {};
  return {
    title: project.title[lang],
    description: project.summary[lang],
    alternates: {
      canonical: `/${lang}/projects/${slug}`,
      languages: { fa: `/fa/projects/${slug}`, en: `/en/projects/${slug}` },
    },
    openGraph: {
      title: `${project.title[lang]} | ${lang === "fa" ? "سینا بوربور" : "Sina Bourbour"}`,
      description: project.summary[lang],
      url: `/${lang}/projects/${slug}`,
      locale: lang === "fa" ? "fa_IR" : "en_US",
      type: "article",
      images: [{ url: `/og/${lang}-${slug}.jpg`, width: 1200, height: 630, alt: project.title[lang] }],
    },
    twitter: { card: "summary_large_image", images: [`/og/${lang}-${slug}.jpg`] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();
  const dict = await getDictionary(lang);
  const t = dict.projects;

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className={`section ${styles.page}`} style={{ "--accent": project.accent } as CSSProperties}>
      <div className="container">
        <Link href={`/${lang}#${sectionIds.projects}`} className={styles.back}>
          {t.back}
        </Link>

        <header className={styles.header}>
          <p className={`mono ${styles.sheet}`}>P-{String(index + 1).padStart(2, "0")} · {categoryLabels[project.category][lang]}</p>
          <h1 className={styles.title}>{project.title[lang]}</h1>
          <p className={styles.summary}>{project.summary[lang]}</p>

          <div className={styles.actions}>
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {t.live} ↗
              </a>
            ) : null}
            {project.sourceUrl ? (
              <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                {t.source} ↗
              </a>
            ) : (
              <span className={styles.private}>{t.sourcePrivate}</span>
            )}
          </div>
        </header>

        <div className={styles.layout}>
          <div className={styles.main}>
            <section className={styles.block}>
              <h2>{t.problem}</h2>
              <p>{project.problem[lang]}</p>
            </section>
            <section className={styles.block}>
              <h2>{t.highlights}</h2>
              <ul className={styles.highlights}>
                {project.highlights[lang].map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </section>
            <section className={styles.block}>
              <h2>{t.result}</h2>
              <p>{project.result[lang]}</p>
            </section>
          </div>

          <aside className={styles.titleBlock} aria-label={t.details}>
            <dl>
              <div>
                <dt>{t.role}</dt>
                <dd>{project.role[lang]}</dd>
              </div>
              <div>
                <dt>{t.year}</dt>
                <dd className="mono">{project.year}</dd>
              </div>
              <div>
                <dt>{t.status}</dt>
                <dd>{statusLabels[project.status][lang]}</dd>
              </div>
              <div>
                <dt>{t.stack}</dt>
                <dd>
                  <ul className={styles.stack}>
                    {project.stack.map((s) => (
                      <li key={s} className="mono">
                        {s}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <Link href={`/${lang}/projects/${next.slug}`} className={styles.next}>
          <span className="mono">NEXT →</span>
          <strong>{next.title[lang]}</strong>
        </Link>
      </div>
    </article>
  );
}
