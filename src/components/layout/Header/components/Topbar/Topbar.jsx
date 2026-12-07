"use client";

import { useState } from "react";
import styles from "./Topbar.module.scss";
import { TOPBAR_DATA } from "@/constants/header";

export default function Topbar() {
  const [activeLang, setActiveLang] = useState(TOPBAR_DATA.languages[0]);

  return (
    <div className={styles.topbar} aria-label="Hotel contact details">
      <div className={styles.inner}>
        <div className={styles.side}>
          <span className={styles.item}>{TOPBAR_DATA.address}</span>
          <a
            href={TOPBAR_DATA.phoneHref}
            className={`${styles.item} ${styles.wideOnly}`}
          >
            {TOPBAR_DATA.phoneLabel} {TOPBAR_DATA.phone}
          </a>
        </div>

        <div className={`${styles.side} ${styles.sideRight}`}>
          <span className={`${styles.item} ${styles.highlight} ${styles.wideOnly}`}>
            <svg
              className={styles.icon}
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 10V2" />
              <path d="M16 18a4 4 0 0 0-8 0" />
              <path d="M2 18h2" />
              <path d="M20 18h2" />
              <path d="M22 22H2" />
              <path d="m16 6-4 4-4-4" />
              <path d="m19.07 10.93-1.41 1.41" />
              <path d="m4.93 10.93 1.41 1.41" />
            </svg>
            {TOPBAR_DATA.sunset}
          </span>

          <a href={TOPBAR_DATA.emailHref} className={styles.item}>
            {TOPBAR_DATA.email}
          </a>

          <span className={styles.divider} aria-hidden="true">
            |
          </span>

          <div className={styles.langs} role="group" aria-label="Language selector">
            {TOPBAR_DATA.languages.map((lang, idx) => (
              <span key={lang} className={styles.langWrap}>
                {idx > 0 && <span className={styles.langSlash}>/</span>}
                <button
                  type="button"
                  onClick={() => setActiveLang(lang)}
                  className={`${styles.langBtn} ${
                    activeLang === lang ? styles.langActive : ""
                  }`}
                >
                  {lang}
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
