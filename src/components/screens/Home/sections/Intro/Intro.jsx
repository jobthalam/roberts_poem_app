import Image from "next/image";
import Link from "next/link";
import styles from "./Intro.module.scss";
import { INTRO_DATA } from "@/constants/intro";
import StatsRow from "@/components/screens/Home/sections/Intro/components/StatsRow/StatsRow";
import SpinningBadge from "@/components/screens/Home/sections/Intro/components/SpinningBadge/SpinningBadge";

export default function Intro() {
  return (
    <section id="intro" className={styles.intro} aria-label="Welcome to Robert’s Poem">
      <div className={styles.grid}>
        <div className={styles.textCol}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>{INTRO_DATA.eyebrow}</span>
          </div>

          <p className={styles.lead}>{INTRO_DATA.lead}</p>

          <p className={styles.body}>{INTRO_DATA.body}</p>

          <StatsRow stats={INTRO_DATA.stats} />

          <div className={styles.foot}>
            <Link href={INTRO_DATA.cta.href} className={styles.storyLink}>
              <span>{INTRO_DATA.cta.label}</span>
              <svg
                width="18"
                height="18"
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

            <div className={styles.person}>
              <span className={styles.avatar}>
                <Image
                  src={INTRO_DATA.manager.avatar}
                  alt={INTRO_DATA.manager.name}
                  width={48}
                  height={48}
                  className={styles.avatarImg}
                />
              </span>
              <span className={styles.personText}>
                <b>{INTRO_DATA.manager.name}</b>
                <span>{INTRO_DATA.manager.role}</span>
              </span>
            </div>
          </div>
        </div>

        <div className={styles.mediaCol}>
          <div className={styles.tallWrap}>
            <div className={`${styles.photoBox} ${styles.tallPhoto}`}>
              <Image
                src={INTRO_DATA.tallPhoto.src}
                alt={INTRO_DATA.tallPhoto.alt}
                fill
                sizes="(max-width: 991px) 50vw, 340px"
                className={styles.photoImg}
              />
              <span className={styles.caption}>{INTRO_DATA.tallPhoto.caption}</span>
            </div>

            <SpinningBadge text={INTRO_DATA.badgeText} />
          </div>

          <div className={styles.rightCol}>
            <div className={`${styles.photoBox} ${styles.smallPhoto}`}>
              <Image
                src={INTRO_DATA.smallPhoto.src}
                alt={INTRO_DATA.smallPhoto.alt}
                fill
                sizes="(max-width: 991px) 50vw, 340px"
                className={styles.photoImg}
              />
              <span className={styles.caption}>{INTRO_DATA.smallPhoto.caption}</span>
            </div>

            <div className={styles.award}>
              <svg
                className={styles.awardIcon}
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="6" />
                <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
              </svg>
              <div>
                <div className={styles.awardTitle}>{INTRO_DATA.award.title}</div>
                <div className={styles.awardText}>{INTRO_DATA.award.subtitle}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
