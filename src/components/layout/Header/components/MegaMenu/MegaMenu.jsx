import Image from "next/image";
import Link from "next/link";
import styles from "./MegaMenu.module.scss";

export default function MegaMenu({ item, onClose }) {
  if (item.type === "mega-demos") {
    return (
      <div className={`${styles.panel} ${styles.panelMega} ${styles.panelWide}`}>
        <div className={styles.demosHead}>
          <div>
            <div className={styles.eyebrow}>{item.eyebrow}</div>
            <h2 className={styles.demosTitle}>Explore Robert’s Poem</h2>
          </div>
          <Link href={item.ctaHref} className={styles.allLink} onClick={onClose}>
            {item.ctaLabel}
          </Link>
        </div>

        <ul className={styles.demosGrid}>
          {item.demos.map((demo) => (
            <li key={demo.title}>
              <Link href={demo.href} className={styles.demoCard} onClick={onClose}>
                <div className={styles.shot}>
                  <Image
                    src={demo.img}
                    alt={demo.title}
                    fill
                    sizes="(max-width: 1366px) 22vw, 300px"
                    className={styles.imgCover}
                  />
                </div>
                <div className={styles.demoRow}>
                  <div>
                    <span className={styles.demoTitle}>{demo.title}</span>
                    <span className={styles.desc}>{demo.sub}</span>
                  </div>
                  {demo.badge && (
                    <span
                      className={`${styles.badge} ${
                        demo.strong ? styles.badgeStrong : ""
                      }`}
                    >
                      {demo.badge}
                    </span>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (item.type === "list") {
    return (
      <ul className={`${styles.panel} ${styles.panelList}`}>
        {item.links.map((link, idx) =>
          link.separator ? (
            <li key={`sep-${idx}`} className={styles.sep} aria-hidden="true" />
          ) : (
            <li key={link.label}>
              <Link href={link.href} onClick={onClose}>
                {link.label}
              </Link>
            </li>
          )
        )}
      </ul>
    );
  }

  if (item.type === "mega-cards") {
    return (
      <div className={`${styles.panel} ${styles.panelMega} ${styles.panelFit}`}>
        <ul className={styles.cardsGrid}>
          {item.cards.map((card) => (
            <li key={card.title}>
              <Link href={card.href} className={styles.cardItem} onClick={onClose}>
                <div className={styles.thumb}>
                  <Image
                    src={card.img}
                    alt={card.title}
                    width={76}
                    height={76}
                    className={styles.imgCover}
                  />
                </div>
                <div>
                  <span className={styles.cardTitle}>{card.title}</span>
                  <span className={styles.desc}>{card.desc}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (item.type === "mega-columns") {
    return (
      <div className={`${styles.panel} ${styles.panelMega} ${styles.panelFit}`}>
        <div className={styles.columnsWrap}>
          {item.columns.map((col) => (
            <div key={col.heading} className={styles.col}>
              <Link href={col.href} className={styles.colHead} onClick={onClose}>
                {col.heading}
              </Link>
              <ul className={styles.colList}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} onClick={onClose}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <Link href={item.feature.href} className={styles.feature} onClick={onClose}>
            <div className={styles.featureImg}>
              <Image
                src={item.feature.img}
                alt={item.feature.title}
                fill
                sizes="220px"
                className={styles.imgCover}
              />
            </div>
            <span className={styles.featureTitle}>{item.feature.title}</span>
            <span className={styles.desc}>{item.feature.desc}</span>
          </Link>
        </div>
      </div>
    );
  }

  return null;
}
