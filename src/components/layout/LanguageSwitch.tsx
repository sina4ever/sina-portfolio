"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeLabel, type Locale } from "@/i18n/config";
import styles from "./Controls.module.css";

/** Links to the same page in the other language. */
export function LanguageSwitch({ lang }: { lang: Locale }) {
  const pathname = usePathname() ?? `/${lang}`;
  const other = locales.find((l) => l !== lang) ?? lang;
  const target = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`);

  return (
    <Link href={target} className={styles.control} hrefLang={other} lang={other} prefetch={false}>
      {other === "en" ? "EN" : "فا"}
      <span className="visually-hidden">{localeLabel[other]}</span>
    </Link>
  );
}
