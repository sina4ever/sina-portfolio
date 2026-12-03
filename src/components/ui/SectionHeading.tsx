import styles from "./SectionHeading.module.css";

interface Props {
  sheet: string;
  title: string;
  intro?: string;
  id: string;
}

/** Section title styled like a drawing-sheet label: sheet number, title, measured rule. */
export function SectionHeading({ sheet, title, intro, id }: Props) {
  return (
    <header className={styles.heading}>
      <div className={styles.row}>
        <span className={`mono ${styles.sheet}`}>{sheet}</span>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
        <span className={styles.rule} aria-hidden="true" />
      </div>
      {intro ? <p className={styles.intro}>{intro}</p> : null}
    </header>
  );
}
