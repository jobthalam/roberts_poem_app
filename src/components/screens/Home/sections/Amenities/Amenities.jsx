import styles from "./Amenities.module.scss";
import { AMENITIES_HEADER, AMENITIES_ITEMS } from "@/constants/amenities";
import AmenityCard from "@/components/screens/Home/sections/Amenities/components/AmenityCard/AmenityCard";

export default function Amenities() {
  return (
    <section id="amenities" className={styles.amenities} aria-label="Included in every stay">
      <div className={styles.wrap}>
        <div className={styles.head} data-aos="fade-up">
          <div className={styles.eyebrow}>{AMENITIES_HEADER.eyebrow}</div>
          <h2 className={styles.title}>{AMENITIES_HEADER.title}</h2>
          <p className={styles.intro}>{AMENITIES_HEADER.intro}</p>
        </div>

        <div className={styles.grid}>
          {AMENITIES_ITEMS.map((item, idx) => (
            <AmenityCard key={item.num} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
