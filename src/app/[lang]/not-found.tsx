import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import styles from "./not-found.module.css";

export default async function NotFound() {
  const value = (await rootLang()) ?? "";
  const lang = hasLocale(value) ? value : defaultLocale;
  const dict = await getDictionary(lang);

  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <p className={`mono ${styles.code}`}>404 · ±∞ mm</p>
        <h1 className={styles.title}>{dict.notFound.title}</h1>
        <p className={styles.body}>{dict.notFound.body}</p>
        <Link href={`/${lang}`} className={`btn btn-primary ${styles.home}`}>
          {dict.notFound.home}
        </Link>
      </div>
    </section>
  );
}
