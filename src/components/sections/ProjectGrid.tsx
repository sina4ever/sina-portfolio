"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import type { ProjectCategory, ProjectStatus } from "@/content/types";
import styles from "./Projects.module.css";

export interface ProjectCardData {
  slug: string;
  sheet: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  status: ProjectStatus;
  statusLabel: string;
  year: number;
  stack: string[];
  liveUrl?: string;
  sourceUrl?: string;
  accent: string;
  featured: boolean;
}

interface Props {
  lang: Locale;
  cards: ProjectCardData[];
  categories: { key: ProjectCategory; label: string }[];
  labels: {
    all: string;
    live: string;
    source: string;
    sourcePrivate: string;
    details: string;
    filterLabel: string;
    empty: string;
  };
}

type Filter = ProjectCategory | "all";

export function ProjectGrid({ lang, cards, categories, labels }: Props) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? cards : cards.filter((c) => c.category === filter);
  const count = (f: Filter) => (f === "all" ? cards.length : cards.filter((c) => c.category === f).length);

  const filters: { key: Filter; label: string }[] = [{ key: "all", label: labels.all }, ...categories];

  return (
    <>
      <div className={styles.filters} role="group" aria-label={labels.filterLabel}>
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            className={styles.filter}
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
            <span className="mono">{count(f.key)}</span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className={styles.empty}>{labels.empty}</p>
      ) : (
        <ul className={styles.grid}>
          {visible.map((card) => (
            <li
              key={card.slug}
              className={`${styles.card} ${card.featured && filter === "all" ? styles.featured : ""}`}
              style={{ "--accent": card.accent } as CSSProperties}
            >
              <div className={styles.plan} aria-hidden="true">
                <span className={`mono ${styles.sheet}`}>{card.sheet}</span>
                <span className={styles.status} data-status={card.status}>
                  {card.statusLabel}
                </span>
              </div>

              <div className={styles.body}>
                <h3 className={styles.title}>
                  <Link href={`/${lang}/projects/${card.slug}`} className={styles.titleLink}>
                    {card.title}
                  </Link>
                </h3>
                <p className={styles.summary}>{card.summary}</p>

                <ul className={styles.stack}>
                  {card.stack.slice(0, card.featured ? 9 : 5).map((s) => (
                    <li key={s} className="mono">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.footer}>
                <span className={`mono ${styles.year}`}>{card.year}</span>
                <div className={styles.links}>
                  {card.liveUrl ? (
                    <a href={card.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                      {labels.live} ↗
                    </a>
                  ) : null}
                  {card.sourceUrl ? (
                    <a href={card.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                      {labels.source} ↗
                    </a>
                  ) : null}
                  <Link href={`/${lang}/projects/${card.slug}`} className={`${styles.link} ${styles.more}`}>
                    {labels.details}
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
