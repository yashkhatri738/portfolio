"use client";

import { useState, type FormEvent } from "react";
import { profile } from "../content";
import { ArrowUpRight } from "./icons";
import styles from "./Contact.module.css";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [replyTo, setReplyTo] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");

    try {
      const response = await fetch(profile.formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Form service responded ${response.status}`);
      setReplyTo(String(data.get("email") ?? ""));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className={`spotlight ${styles.formCard} ${styles.sent}`} role="status">
        <span className={styles.sentIcon} aria-hidden="true">
          ✓
        </span>
        <h3 className={styles.sentTitle}>Message sent!</h3>
        <p className={styles.sentText}>
          Thanks for reaching out. I&apos;ll reply to {replyTo || "your email"} soon.
        </p>
        <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className={`spotlight ${styles.formCard}`} onSubmit={handleSubmit}>
      <div className={styles.formRow}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="John Doe" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">Your email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="john@company.com"
            required
          />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-subject">Subject</label>
        <input id="contact-subject" name="subject" type="text" placeholder="Project, job offer, collaboration…" />
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="Tell me about your idea or role"
        />
      </div>

      <button type="submit" className={`btn btn-lime ${styles.submit}`} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
        {status !== "sending" && <ArrowUpRight />}
      </button>
      <p className={styles.error} role="alert">
        {status === "error" && (
          <>
            Your message didn&apos;t send. Check your connection and try again, or email me at{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
