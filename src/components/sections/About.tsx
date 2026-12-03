import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fa";
import { journey, profile } from "@/content/profile";
import { sectionIds } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./About.module.css";

export function About({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="section" aria-labelledby={`${sectionIds.about}-title`} id={sectionIds.about}>
      <div className="container">
        <SectionHeading id={`${sectionIds.about}-title`} sheet={dict.about.sheet} title={dict.about.title} />

        <div className={styles.grid}>
          <div className={styles.bio}>
            <h3 className={styles.sub}>{dict.about.lead}</h3>
            {profile.bio[lang].map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}

            <h3 className={`${styles.sub} ${styles.interestsTitle}`}>{dict.about.interestsTitle}</h3>
            <ul className={styles.interests}>
              {profile.interests[lang].map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.sub}>{dict.about.journeyTitle}</h3>
            <ol className={styles.timeline}>
              {journey.map((step) => (
                <li key={step.title.en} className={step.current ? styles.current : undefined}>
                  <span className={styles.node} aria-hidden="true" />
                  <p className={styles.period}>
                    {step.period[lang]}
                    {step.current ? <span className={styles.now}>{dict.about.now}</span> : null}
                  </p>
                  <h4 className={styles.stepTitle}>{step.title[lang]}</h4>
                  {step.place ? <p className={styles.place}>{step.place[lang]}</p> : null}
                  <p className={styles.body}>{step.body[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
