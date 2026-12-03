import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fa";
import { profile } from "@/content/profile";
import type { SocialKind } from "@/content/types";
import { sectionIds } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CopyButton } from "@/components/ui/CopyButton";
import { ContactForm } from "./ContactForm";
import styles from "./Contact.module.css";

const copyable: SocialKind[] = ["email"];

export function Contact({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="section" id={sectionIds.contact} aria-labelledby={`${sectionIds.contact}-title`}>
      <div className="container">
        <SectionHeading
          id={`${sectionIds.contact}-title`}
          sheet={dict.contact.sheet}
          title={dict.contact.title}
          intro={dict.contact.intro}
        />

        <div className={styles.grid}>
          <div>
            <div className={styles.open}>
              <p className={styles.openTitle}>
                <span className={styles.openDot} aria-hidden="true" />
                {dict.contact.open}
              </p>
              <ul className={styles.openRoles}>
                {profile.availability.roles[lang].map((r) => (
                  <li key={r} className="tag">
                    {r}
                  </li>
                ))}
              </ul>
              <p className={styles.openNote}>{profile.availability.note[lang]}</p>
            </div>

            <h3 className={styles.sub}>{dict.contact.channels}</h3>
            <ul className={styles.channels}>
              {profile.socials.map((s) => (
                <li key={s.kind} className={styles.channel}>
                  <a
                    href={s.href}
                    className={styles.channelLink}
                    target={s.kind === "email" ? undefined : "_blank"}
                    rel={s.kind === "email" ? undefined : "noopener noreferrer"}
                  >
                    <span className={styles.icon}>
                      <SocialIcon kind={s.kind} />
                    </span>
                    <span className={styles.channelText}>
                      <span className={styles.channelLabel}>{s.label}</span>
                      <span className={`mono ${styles.channelValue}`}>{s.value}</span>
                    </span>
                  </a>
                  {copyable.includes(s.kind) ? (
                    <CopyButton value={s.value} label={dict.contact.copy} doneLabel={dict.contact.copied} />
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.formCard}>
            <h3 className={styles.sub}>{dict.contact.formTitle}</h3>
            <ContactForm
              email={profile.email}
              labels={{
                name: dict.contact.name,
                email: dict.contact.email,
                message: dict.contact.message,
                send: dict.contact.send,
                hint: dict.contact.hint,
                subject: dict.contact.subject,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
