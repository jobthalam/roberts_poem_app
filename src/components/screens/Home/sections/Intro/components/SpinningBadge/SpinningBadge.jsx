import styles from "./SpinningBadge.module.scss";

export default function SpinningBadge({ text }) {
  return (
    <div className={styles.badge} aria-hidden="true">
      <svg
        className={styles.ring}
        viewBox="0 0 140 140"
        width="132"
        height="132"
        focusable="false"
      >
        <defs>
          <path
            id="tw-intro-badge-ring"
            d="M70,70 m-54,0 a54,54 0 1,1 108,0 a54,54 0 1,1 -108,0"
          />
        </defs>
        <text>
          <textPath
            href="#tw-intro-badge-ring"
            textLength="334"
            lengthAdjust="spacing"
          >
            {text}
          </textPath>
        </text>
      </svg>

      <svg
        className={styles.shell}
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        <path d="M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44" />
      </svg>
    </div>
  );
}
