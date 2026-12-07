import Image from "react-bootstrap/Image";
import Link from "next/link";
import styles from "./Footer.module.scss";
import {
  FOOTER_BOTTOM,
  FOOTER_BRAND,
  FOOTER_CONTACT,
  FOOTER_EXPLORE,
  FOOTER_NEWSLETTER,
} from "@/constants/footer";
import NewsletterForm from "@/components/layout/Footer/components/NewsletterForm/NewsletterForm";
import BackToTop from "@/components/layout/Footer/components/BackToTop/BackToTop";

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.wrap}>
        <div className={styles.cols}>
          <div className={styles.col} data-aos="fade-up">
            <Link href="/" className={styles.logo}>
              <Image
                src={FOOTER_BRAND.logo}
                alt={FOOTER_BRAND.alt}
                width={1024}
                height={849}
                className={styles.logoImg}
              />
            </Link>
            <p className={styles.about}>{FOOTER_BRAND.description}</p>
          </div>

          <div className={styles.col} data-aos="fade-up" data-aos-delay="100">
            <h3 className={styles.head}>{FOOTER_CONTACT.heading}</h3>
            <ul className={styles.contact}>
              <li className={styles.address}>{FOOTER_CONTACT.address}</li>
              <li>
                <a href={FOOTER_CONTACT.phoneHref} className={styles.line}>
                  {FOOTER_CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={FOOTER_CONTACT.emailHref} className={styles.line}>
                  {FOOTER_CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={FOOTER_CONTACT.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.line} ${styles.strong}`}
                >
                  {FOOTER_CONTACT.directionsLabel}
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.col} data-aos="fade-up" data-aos-delay="200">
            <h3 className={styles.head}>{FOOTER_EXPLORE.heading}</h3>
            <ul className={styles.links}>
              {FOOTER_EXPLORE.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col} data-aos="fade-up" data-aos-delay="300">
            <h3 className={styles.head}>{FOOTER_NEWSLETTER.heading}</h3>
            <NewsletterForm />
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.copy}>{FOOTER_BOTTOM.copyright}</div>

          <nav className={styles.social} aria-label="Social">
            {FOOTER_BOTTOM.social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <nav className={styles.legal} aria-label="Legal">
            {FOOTER_BOTTOM.legal.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}
