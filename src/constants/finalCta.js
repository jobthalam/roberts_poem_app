import { SITE_INFO } from "@/constants/site";

export const FINAL_CTA_DATA = {
  eyebrow: "Book direct",
  title: "Your room by the water is waiting",
  text: "Book direct for the best tariff, 10% off for returning guests and a welcome coastal dinner for two.",
  image:
    "https://tidewell.jwsuperthemes.com/beach/wp-content/uploads/sites/2/2026/10/tidewell-bb418a6ad6f551a70aae17ee9bd407bf-scaled.jpg",
  alt: "Lantern-lit wooden boardwalk along the beach under a starry night sky",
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
