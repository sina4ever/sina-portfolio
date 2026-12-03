import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fa";
import { profile } from "@/content/profile";
import styles from "./SiteFooter.module.css";

export function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {profile.name[lang]}. {dict.footer.rights}
        </p>
        <p className={styles.built}>
          <span className={styles.dot} aria-hidden="true" />
          {dict.footer.built}
        </p>
      </div>
    </footer>
  );
}
