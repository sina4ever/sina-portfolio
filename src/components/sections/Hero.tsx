import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fa";
import { profile } from "@/content/profile";
import { skillLayers } from "@/content/skills";
import { sectionIds } from "@/lib/site";
import styles from "./Hero.module.css";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  // Top four layers form the cross-section drawing.
  const layers = skillLayers.slice(0, 4);
  const base = skillLayers[skillLayers.length - 1];

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.kicker}>
            <span className={styles.pulse} aria-hidden="true" />
            {dict.hero.kicker}
          </p>

          <h1 id="hero-title" className={styles.name}>
            {profile.name[lang]}
          </h1>

          <div className={styles.level} aria-hidden="true">
            <span className={styles.beam} />
            <span className={`mono ${styles.levelTag}`}>±0.0 mm</span>
          </div>

          <p className={styles.tagline}>{profile.tagline[lang]}</p>
          <p className={styles.role}>{profile.role[lang]}</p>

          <div className={styles.ctas}>
            <a href={`#${sectionIds.projects}`} className="btn btn-primary">
              {dict.hero.cta}
            </a>
            <a href={`#${sectionIds.contact}`} className="btn btn-ghost">
              {dict.hero.ctaSecondary}
            </a>
          </div>

          <dl className={styles.stats}>
            {profile.stats.map((s) => (
              <div key={s.label.en}>
                <dt>{s.value}</dt>
                <dd>{s.label[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className={styles.drawing} aria-hidden="true">
          <div className={styles.titleBlock}>
            <span className="mono">SECTION A–A</span>
            <span className="mono">1:10</span>
          </div>
          <div className={styles.layers}>
            {layers.map((layer, i) => (
              <div key={layer.id} className={styles.layer} data-i={i}>
                <span className={`mono ${styles.layerNo}`}>L{i + 1}</span>
                <span className={styles.layerName}>{layer.name[lang]}</span>
                <span className={`mono ${styles.layerSkills}`}>{layer.skills.slice(0, 3).join(" · ")}</span>
              </div>
            ))}
            <div className={styles.slab}>
              <span>{base.name[lang]}</span>
            </div>
          </div>
          <div className={styles.dim}>
            <span className="mono">{dict.hero.levelLabel} ✓</span>
          </div>
        </figure>
      </div>
    </section>
  );
}
