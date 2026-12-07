"use client";

import { useEffect, useState } from "react";
import Image from "react-bootstrap/Image";
import styles from "./Preloader.module.scss";
import { BRAND_DATA } from "@/constants/header";
import { SITE_INFO } from "@/constants/site";

const FADE_DURATION_MS = 500;

export default function Preloader() {
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, SITE_INFO.preloaderDurationMs);

    const unmountTimer = setTimeout(() => {
      setIsDone(true);
    }, SITE_INFO.preloaderDurationMs + FADE_DURATION_MS);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      className={`${styles.preloader} ${isExiting ? styles.exiting : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${BRAND_DATA.name}`}
    >
      <div className={styles.inner}>
        <div className={styles.logoWrap}>
          <Image
            src={BRAND_DATA.logo}
            alt={BRAND_DATA.alt}
            width={1024}
            height={849}
            className={styles.logoImg}
          />
        </div>
        <div className={styles.progressTrack} aria-hidden="true">
          <span className={styles.progressBar} />
        </div>
      </div>
    </div>
  );
}
