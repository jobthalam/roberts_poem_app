import Image from "next/image";
import Link from "next/link";
import styles from "./OfferCard.module.scss";

export default function OfferCard({ offer }) {
  return (
    <article className={styles.card}>
      <span className={styles.bar} aria-hidden="true" />

      <div className={styles.media}>
        <Image
          src={offer.image}
          alt={offer.alt}
          fill
          sizes="(max-width: 991px) 100vw, 440px"
          className={styles.img}
        />
        <span className={styles.save}>{offer.badge}</span>
      </div>

      <div className={styles.body}>
        <span className={styles.tag}>{offer.tag}</span>
        <h3 className={styles.name}>
          <Link href={offer.href}>{offer.title}</Link>
        </h3>
        <p className={styles.text}>{offer.description}</p>

        <ul className={styles.inc}>
          {offer.benefits.map((benefit) => (
            <li key={benefit}>
              <svg
                className={styles.checkIcon}
                width="15"
                height="15"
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
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        <div className={styles.foot}>
          <span className={styles.note}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>{offer.validity}</span>
          </span>

          <Link href={offer.href} className={styles.more}>
            <span>{offer.ctaLabel}</span>
            <svg
              width="15"
              height="15"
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
          </Link>
        </div>
      </div>
    </article>
  );
}
