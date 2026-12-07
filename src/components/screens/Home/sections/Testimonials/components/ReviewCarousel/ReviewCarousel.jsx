"use client";

import { useState } from "react";
import styles from "./ReviewCarousel.module.scss";

export default function ReviewCarousel({ reviews }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <div className={styles.card} aria-label="Guest reviews">
      <div className={styles.quoteBadge} aria-hidden="true">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 7H4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h3v2a2 2 0 0 1-2 2H4v2h1a4 4 0 0 0 4-4V9a2 2 0 0 0-2-2Zm11 0h-6a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h3v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V9a2 2 0 0 0-2-2Z" />
        </svg>
      </div>

      <div className={styles.slides}>
        {reviews.map((review, idx) => {
          const isOn = idx === activeIndex;
          return (
            <div
              key={review.id}
              className={`${styles.slide} ${isOn ? styles.slideOn : ""}`}
              aria-hidden={!isOn}
            >
              <blockquote className={styles.quote}>{review.quote}</blockquote>

              <div className={styles.by}>
                <span className={styles.avatar}>{review.initials}</span>
                <div className={styles.who}>
                  <b>{review.name}</b>
                  <span>{review.stay}</span>
                </div>
                <span className={styles.site}>{review.source}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.nav}>
        <button
          type="button"
          className={styles.arrow}
          onClick={handlePrev}
          aria-label="Previous review"
        >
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
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
        </button>

        <span className={styles.count} aria-live="polite">
          {activeIndex + 1} / {reviews.length}
        </span>

        <button
          type="button"
          className={styles.arrow}
          onClick={handleNext}
          aria-label="Next review"
        >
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
    </div>
  );
}
