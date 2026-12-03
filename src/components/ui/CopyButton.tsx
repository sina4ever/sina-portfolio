"use client";

import { useState } from "react";
import styles from "./CopyButton.module.css";

export function CopyButton({ value, label, doneLabel }: { value: string; label: string; doneLabel: string }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      /* clipboard can be unavailable (http, old browser); nothing else to do */
    }
  }

  return (
    <button type="button" className={styles.copy} onClick={copy} aria-live="polite">
      {done ? doneLabel : label}
    </button>
  );
}
