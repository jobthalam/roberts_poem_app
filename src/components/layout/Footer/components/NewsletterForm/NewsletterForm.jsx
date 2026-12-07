"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./NewsletterForm.module.scss";
import { FOOTER_NEWSLETTER } from "@/constants/footer";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFeedback({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    if (!agreed) {
      setFeedback({
        type: "error",
        text: "Please agree to the Privacy Policy first.",
      });
      return;
    }

    setFeedback({
      type: "success",
      text: "Thank you — you are subscribed to seasonal offers.",
    });
    setEmail("");
    setAgreed(false);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} aria-label="Newsletter" noValidate>
      <label htmlFor="tw-newsletter-email" className={styles.text}>
        {FOOTER_NEWSLETTER.text}
      </label>

      <div className={styles.field}>
        <input
          id="tw-newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (feedback.text) setFeedback({ type: "", text: "" });
          }}
          placeholder={FOOTER_NEWSLETTER.placeholder}
          aria-label="Email address"
          required
        />
        <button type="submit" aria-label="Subscribe">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>

      <label className={styles.consent}>
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => {
            setAgreed(e.target.checked);
            if (feedback.text) setFeedback({ type: "", text: "" });
          }}
        />
        <span>
          {FOOTER_NEWSLETTER.consentPrefix}{" "}
          <Link href={FOOTER_NEWSLETTER.privacyHref}>
            {FOOTER_NEWSLETTER.privacyLabel}
          </Link>
        </span>
      </label>

      {feedback.text && (
        <div
          className={`${styles.feedback} ${
            feedback.type === "error" ? styles.feedbackError : styles.feedbackSuccess
          }`}
          role="status"
        >
          {feedback.text}
        </div>
      )}
    </form>
  );
}
