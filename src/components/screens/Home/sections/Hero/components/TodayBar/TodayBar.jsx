import styles from "./TodayBar.module.scss";
import { TODAY_AT_LAGOON } from "@/constants/hero";
import HeroIcon from "@/components/screens/Home/sections/Hero/components/HeroIcon/HeroIcon";

export default function TodayBar() {
  return (
    <div className={styles.wrap}>
      <div
        className={styles.today}
        aria-label={TODAY_AT_LAGOON.title}
        data-aos="fade-up"
        data-aos-delay="120"
      >
        <div className={styles.title}>
          <span className={styles.liveDot} aria-hidden="true" />
          <span>{TODAY_AT_LAGOON.title}</span>
        </div>

        <ul className={styles.facts}>
          {TODAY_AT_LAGOON.facts.map((fact) => (
            <li key={fact.id} className={styles.factItem}>
              <HeroIcon name={fact.icon} size={20} className={styles.icon} />
              <div className={styles.factText}>
                <span className={styles.key}>{fact.label}</span>
                <span className={styles.val}>{fact.value}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
