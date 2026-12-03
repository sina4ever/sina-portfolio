"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fa";
import { sectionIds } from "@/lib/site";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./SiteHeader.module.css";

interface Props {
  lang: Locale;
  dict: Dictionary;
}

export function SiteHeader({ lang, dict }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { id: sectionIds.about, label: dict.nav.about },
    { id: sectionIds.skills, label: dict.nav.skills },
    { id: sectionIds.projects, label: dict.nav.projects },
    { id: sectionIds.contact, label: dict.nav.contact },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link href={`/${lang}`} className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles.mark} aria-hidden="true">
            S<span>B</span>
          </span>
          <span className={styles.brandText}>{lang === "fa" ? "سینا بوربور" : "Sina Bourbour"}</span>
        </Link>

        <nav
          id="site-nav"
          className={`${styles.nav} ${open ? styles.navOpen : ""}`}
          aria-label={dict.nav.menu}
        >
          <ul>
            {links.map((l, i) => (
              <li key={l.id}>
                <Link href={`/${lang}#${l.id}`} onClick={() => setOpen(false)}>
                  <span className={`mono ${styles.idx}`}>0{i + 1}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <LanguageSwitch lang={lang} />
          <ThemeToggle labels={dict.theme} />
          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? dict.nav.close : dict.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
