import Image from "react-bootstrap/Image";
import Link from "next/link";
import styles from "./FinalCta.module.scss";
import { FINAL_CTA_DATA } from "@/constants/finalCta";

export default function FinalCta() {
  return (
    <section id="book-direct" className={styles.cta} aria-label="Book direct">
      <div className={styles.frame} data-aos="fade-up">
        <div className={styles.media}>
          <Image
            src={FINAL_CTA_DATA.image}
            alt={FINAL_CTA_DATA.alt}
            className={styles.img}
          />
          <div className={styles.shade} aria-hidden="true" />
        </div>

        <div className={styles.content} data-aos="fade-up" data-aos-delay="120">
          <div className={styles.eyebrow}>{FINAL_CTA_DATA.eyebrow}</div>
          <h2 className={styles.title}>{FINAL_CTA_DATA.title}</h2>
          <p className={styles.text}>{FINAL_CTA_DATA.text}</p>

          <div className={styles.buttons}>
            <Link href={FINAL_CTA_DATA.primaryCta.href} className={styles.btnAccent}>
              {FINAL_CTA_DATA.primaryCta.label}
            </Link>
            <a href={FINAL_CTA_DATA.secondaryCta.href} className={styles.btnLight}>
              {FINAL_CTA_DATA.secondaryCta.label}
            </a>
          </div>

          <ul className={styles.perks}>
            {FINAL_CTA_DATA.perks.map((perk) => (
              <li key={perk}>
                <svg
                  className={styles.checkIcon}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
