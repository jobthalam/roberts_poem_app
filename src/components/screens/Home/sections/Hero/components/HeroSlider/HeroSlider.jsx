"use client";

import Image from "react-bootstrap/Image";
import Link from "next/link";
import styles from "./HeroSlider.module.scss";
import HeroIcon from "@/components/screens/Home/sections/Hero/components/HeroIcon/HeroIcon";

export default function HeroSlider({
  slides,
  activeIndex,
  prevIndex,
  hasMoved,
  isPaused,
  onPrev,
  onNext,
  onSelect,
  onPauseChange,
}) {
  return (
    <div
      className={`${styles.slider} ${hasMoved ? styles.isMoved : ""} ${
        isPaused ? styles.isStill : ""
      }`}
      aria-label="Robert’s Poem highlights"
      onMouseEnter={() => onPauseChange(true)}
      onMouseLeave={() => onPauseChange(false)}
    >
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        const isWas = idx === prevIndex && prevIndex !== activeIndex;
        const HeadingTag = idx === 0 ? "h1" : "h2";

        return (
          <div
            key={slide.id}
            className={`${styles.slide} ${isActive ? styles.isOn : ""} ${
              isWas ? styles.isWas : ""
            }`}
            aria-hidden={!isActive}
            aria-label={`${idx + 1} of ${slides.length}`}
          >
            <div className={styles.bg}>
              <div className={styles.media}>
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  className={styles.img}
                />
              </div>
              <div className={styles.shade} />
            </div>

            <div className={styles.wrap}>
              <div className={styles.copy}>
                <div className={`${styles.eyebrow} ${styles.rise} ${styles.rise1}`}>
                  <span className={styles.eyebrowLine} aria-hidden="true" />
                  <span>{slide.eyebrow}</span>
                </div>

                <HeadingTag className={`${styles.title} ${styles.rise} ${styles.rise2}`}>
                  {slide.titleBefore}
                  <em>{slide.titleEm}</em>
                  {slide.titleAfter}
                </HeadingTag>

                <p className={`${styles.text} ${styles.rise} ${styles.rise3}`}>
                  {slide.text}
                </p>

                <div className={`${styles.cta} ${styles.rise} ${styles.rise4}`}>
                  <Link href={slide.primaryCta.href} className={styles.btn}>
                    <span>{slide.primaryCta.label}</span>
                    <HeroIcon name="arrowRight" size={16} />
                  </Link>

                  {slide.secondaryCta.isVideo ? (
                    <Link href={slide.secondaryCta.href} className={styles.play}>
                      <span className={styles.playCircle} aria-hidden="true">
                        <HeroIcon name="play" size={16} />
                      </span>
                      <span>{slide.secondaryCta.label}</span>
                    </Link>
                  ) : (
                    <Link href={slide.secondaryCta.href} className={styles.link}>
                      {slide.secondaryCta.label}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className={styles.ui}>
        <div className={styles.wrap}>
          <div className={styles.side}>
            <div className={styles.nav}>
              <button
                type="button"
                className={styles.arrow}
                onClick={onPrev}
                aria-label="Previous slide"
              >
                <HeroIcon name="arrowLeft" size={18} />
              </button>
              <button
                type="button"
                className={styles.arrow}
                onClick={onNext}
                aria-label="Next slide"
              >
                <HeroIcon name="arrowRight" size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
