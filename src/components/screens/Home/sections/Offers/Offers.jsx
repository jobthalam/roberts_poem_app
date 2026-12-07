import Link from "next/link";
import styles from "./Offers.module.scss";
import { OFFERS_DATA, OFFERS_HEADER } from "@/constants/offers";
import OfferCard from "@/components/screens/Home/sections/Offers/components/OfferCard/OfferCard";

export default function Offers() {
  return (
    <section id="offers" className={styles.offers} aria-label="Special offers">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <div>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>{OFFERS_HEADER.eyebrow}</span>
            </div>
            <h2 className={styles.title}>{OFFERS_HEADER.title}</h2>
          </div>

          <Link href={OFFERS_HEADER.ctaHref} className={styles.allBtn}>
            {OFFERS_HEADER.ctaLabel}
          </Link>
        </div>

        <div className={styles.grid}>
          {OFFERS_DATA.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </div>
    </section>
  );
}
