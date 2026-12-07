import "aos/dist/aos.css";
import "../styles/globals.scss";
import styles from "./layout.module.scss";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import Preloader from "@/components/common/Preloader/Preloader";
import AosInit from "@/components/common/AosInit/AosInit";
import FONTS, { FONT_VARIABLES } from "@/styles/fonts";
import { SITE_INFO } from "@/constants/site";
import { HERO_SLIDES } from "@/constants/hero";

const bannerSlide = HERO_SLIDES[0];

export const metadata = {
  metadataBase: new URL(SITE_INFO.siteUrl),
  title: SITE_INFO.fullName,
  description: SITE_INFO.seoDescription,
  openGraph: {
    title: SITE_INFO.fullName,
    description: SITE_INFO.seoDescription,
    type: "website",
    locale: "en_IN",
    siteName: SITE_INFO.fullName,
    images: [
      {
        url: bannerSlide.image,
        alt: bannerSlide.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_INFO.fullName,
    description: SITE_INFO.seoDescription,
    images: [bannerSlide.image],
  },
  icons: {
    icon: "/images/roberts-poem-logo.png",
    apple: "/images/roberts-poem-logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={FONT_VARIABLES}>
      <body>
        <AosInit />
        <Preloader />
        <Header />
        <main className={`${styles.main} ${FONTS.body}`}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
