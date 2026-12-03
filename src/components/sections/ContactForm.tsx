"use client";

import type { FormEvent } from "react";
import styles from "./Contact.module.css";

interface Props {
  email: string;
  labels: { name: string; email: string; message: string; send: string; hint: string; subject: string };
}

/**
 * The site has no back end or API keys, so the form composes an email in the
 * visitor's own mail app instead of sending it through a server.
 */
export function ContactForm({ email, labels }: Props) {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("from") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const body = `${message}\n\n— ${name}${from ? ` (${from})` : ""}`;
    const href = `mailto:${email}?subject=${encodeURIComponent(`${labels.subject}: ${name}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label className={styles.field}>
        <span>{labels.name}</span>
        <input name="name" required autoComplete="name" maxLength={80} />
      </label>
      <label className={styles.field}>
        <span>{labels.email}</span>
        <input name="from" type="email" autoComplete="email" maxLength={120} dir="ltr" />
      </label>
      <label className={styles.field}>
        <span>{labels.message}</span>
        <textarea name="message" required rows={5} maxLength={2000} />
      </label>
      <button type="submit" className="btn btn-primary">
        {labels.send}
      </button>
      <p className={styles.hint}>{labels.hint}</p>
    </form>
  );
}
