import styles from "./AmenityCard.module.scss";
import AmenityIcon from "@/components/screens/Home/sections/Amenities/components/AmenityIcon/AmenityIcon";

export default function AmenityCard({ item, index = 0 }) {
  return (
    <div
      className={styles.item}
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 100}
    >
      <span className={styles.num}>{item.num}</span>
      <div className={styles.iconBox}>
        <AmenityIcon name={item.icon} />
      </div>
      <h3 className={styles.name}>{item.title}</h3>
      <p className={styles.text}>{item.text}</p>
      <span className={styles.extra}>{item.extra}</span>
    </div>
  );
}
