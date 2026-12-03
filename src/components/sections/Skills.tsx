import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fa";
import { skillLayers } from "@/content/skills";
import { sectionIds } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./Skills.module.css";

export function Skills({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="section" id={sectionIds.skills} aria-labelledby={`${sectionIds.skills}-title`}>
      <div className="container">
        <SectionHeading
          id={`${sectionIds.skills}-title`}
          sheet={dict.skills.sheet}
          title={dict.skills.title}
          intro={dict.skills.intro}
        />

        <ol className={styles.stack}>
          {skillLayers.map((layer, i) => (
            <li key={layer.id} className={styles.layer} data-layer={layer.id}>
              <div className={styles.meta}>
                <span className={`mono ${styles.no}`}>
                  {dict.skills.layer} {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.name}>{layer.name[lang]}</h3>
                <p className={styles.desc}>{layer.description[lang]}</p>
              </div>
              <ul className={styles.chips}>
                {layer.skills.map((s) => (
                  <li key={s} className={`mono ${styles.chip}`}>
                    {s}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
