import styles from "./StatsRow.module.scss";

export default function StatsRow({ stats }) {
  return (
    <div className={styles.stats}>
      {stats.map((stat) => (
        <div
          key={stat.id}
          className={`${styles.item} ${stat.isAccent ? styles.itemAccent : ""}`}
        >
          <div className={styles.num}>{stat.value}</div>
          <div className={styles.label}>{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
