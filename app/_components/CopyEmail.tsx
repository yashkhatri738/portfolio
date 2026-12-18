"use client";

import { useEffect, useState } from "react";
import { profile } from "../content";
import { CheckIcon, CopyIcon } from "./icons";
import styles from "./Contact.module.css";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className={`spotlight ${styles.emailCard}`}>
      <p className={styles.small}>Email me at</p>
      <div className={styles.emailRow}>
        <a href={`mailto:${profile.email}`} className={styles.email}>
          {profile.email}
        </a>
        <button
          type="button"
          className={styles.copy}
          onClick={copy}
          aria-label={copied ? "Email address copied" : "Copy email address"}
          data-copied={copied}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </button>
      </div>
      <p className={styles.copied} role="status">
        {copied ? "Copied to clipboard" : ""}
      </p>
    </div>
  );
}
