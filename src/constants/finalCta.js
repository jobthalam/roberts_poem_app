import { SITE_INFO } from "@/constants/site";

export const FINAL_CTA_DATA = {
  eyebrow: "Book direct",
  title: "Your room by the water is waiting",
  text: "Book direct for the best tariff, 10% off for returning guests and a welcome coastal dinner for two.",
  image: "/images/hero/hero-beachfront.webp",
  alt: "Robert’s Poem – Resort by the Beach along the sunset shoreline",
  primaryCta: {
    label: "Check availability",
    href: "#booking",
  },
  secondaryCta: {
    label: `Call ${SITE_INFO.phone}`,
    href: SITE_INFO.phoneHref,
  },
  perks: [
    "Best tariff, guaranteed",
    "Returning guests save 10%",
    "Welcome dinner for two",
  ],
};
