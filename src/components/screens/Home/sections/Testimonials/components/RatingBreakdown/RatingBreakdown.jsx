import styles from "./RatingBreakdown.module.scss";

export default function RatingBreakdown({ data }) {
  return (
    <div className={styles.scoreCol}>
      <div className={styles.eyebrow}>
        <span className={styles.eyebrowLine} aria-hidden="true" />
        <span>{data.eyebrow}</span>
      </div>

      <div className={styles.big}>
        {data.score}
        <span>{data.outOf}</span>
      </div>

      <div className={styles.stars} aria-label="Rated 5 out of 5">
        {[0, 1, 2, 3, 4].map((idx) => (
          <svg
            key={idx}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>

      <p className={styles.based}>{data.basedOn}</p>

      <ul className={styles.cats}>
        {data.categories.map((cat) => (
          <li key={cat.label} className={styles.catItem}>
            <span>{cat.label}</span>
            <span className={styles.bar}>
              <i className={styles[`fill${cat.percent}`]} />
            </span>
            <b>{cat.score}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
