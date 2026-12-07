import { Marcellus, Jost } from "next/font/google";

const headingFont = Marcellus({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Jost({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const FONTS = {
  heading: headingFont.className,
  body: bodyFont.className,
  font1: bodyFont.className,
  font2: headingFont.className,
};

export const FONT_VARIABLES = `${headingFont.variable} ${bodyFont.variable}`;

export default FONTS;
