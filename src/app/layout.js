import "../styles/globals.scss";
import styles from "./layout.module.scss";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import FONTS, { FONT_VARIABLES } from "@/styles/fonts";

export const metadata = {
  title: "Robert’s Poem – Resort by the Beach",
  description:
    "Coastal luxury and serene beachfront living at Robert’s Poem – Resort by the Beach.",
  icons: {
    icon: "/images/roberts-poem-logo.png",
    apple: "/images/roberts-poem-logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={FONT_VARIABLES}>
      <body>
        <Header />
        <main className={`${styles.main} ${FONTS.body}`}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
