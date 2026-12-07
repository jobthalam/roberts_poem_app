"use client";

import { useCallback, useEffect, useState } from "react";
import styles from "./Hero.module.scss";
import { HERO_SLIDES } from "@/constants/hero";
import HeroSlider from "@/components/screens/Home/sections/Hero/components/HeroSlider/HeroSlider";
import BookingWidget from "@/components/screens/Home/sections/Hero/components/BookingWidget/BookingWidget";
import TodayBar from "@/components/screens/Home/sections/Hero/components/TodayBar/TodayBar";

const SLIDE_DURATION_MS = 7000;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [hasMoved, setHasMoved] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback((nextIndex) => {
    setActiveIndex((current) => {
      const normalized = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      if (normalized !== current) {
        setPrevIndex(current);
        setHasMoved(true);
      }
      return normalized;
    });
  }, []);

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % HERO_SLIDES.length;
        setPrevIndex(current);
        setHasMoved(true);
        return next;
      });
    }, SLIDE_DURATION_MS);

    return () => clearInterval(timer);
  }, [isPaused, activeIndex]);

  return (
    <section className={styles.hero} aria-label="Robert’s Poem – Resort by the Beach">
      <HeroSlider
        slides={HERO_SLIDES}
        activeIndex={activeIndex}
        prevIndex={prevIndex}
        hasMoved={hasMoved}
        isPaused={isPaused}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelect={goTo}
        onPauseChange={setIsPaused}
      />

      <BookingWidget />

      <TodayBar />
    </section>
  );
}
