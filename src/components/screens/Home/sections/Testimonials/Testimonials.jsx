import styles from "./Testimonials.module.scss";
import {
  TESTIMONIALS_LOGOS,
  TESTIMONIALS_REVIEWS,
  TESTIMONIALS_SCORE,
} from "@/constants/testimonials";
import RatingBreakdown from "@/components/screens/Home/sections/Testimonials/components/RatingBreakdown/RatingBreakdown";
import ReviewCarousel from "@/components/screens/Home/sections/Testimonials/components/ReviewCarousel/ReviewCarousel";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className={styles.testimonials}
      aria-label="Guest reviews"
    >
      <div className={styles.wrap}>
        <div className={styles.row}>
          <div data-aos="fade-up">
            <RatingBreakdown data={TESTIMONIALS_SCORE} />
          </div>
          <div data-aos="fade-up" data-aos-delay="120">
            <ReviewCarousel reviews={TESTIMONIALS_REVIEWS} />
          </div>
        </div>

        <ul className={styles.logos} aria-label="Awards and press">
          {TESTIMONIALS_LOGOS.map((logo, idx) => (
            <li
              key={logo.id}
              className={styles.logoItem}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
            >
              <span className={styles.logoTitle}>{logo.title}</span>
              <span className={styles.logoSub}>{logo.subtitle}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
