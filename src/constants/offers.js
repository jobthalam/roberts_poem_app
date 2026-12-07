import { formatINR } from "@/constants/site";

export const OFFERS_HEADER = {
  eyebrow: "Special offers",
  title: "Stay a little longer",
  ctaLabel: "All offers",
  ctaHref: "/offers",
};

export const OFFERS_DATA = [
  {
    id: "long-stay",
    tag: "Long stay",
    badge: "Fourth night free",
    title: "Stay 4 nights, pay for 3",
    description:
      "The fourth night is on us in any room or villa, with daily breakfast included.",
    image: "/images/hero/hero-poolside.webp",
    alt: "Poolside loungers and ocean view at Robert’s Poem",
    benefits: ["Daily breakfast for two", "Late check-out at 14:00 IST"],
    validity: "Valid until 30/04/2027",
    ctaLabel: "View offer",
    href: "#booking",
  },
  {
    id: "couples",
    tag: "Couples",
    badge: `From ${formatINR(78000)}`,
    title: "Honeymoon by the bay",
    description:
      "A pool villa, a private beach dinner and a couples Ayurvedic ritual at the spa.",
    image: "/images/hero/hero-dining.webp",
    alt: "Candlelit oceanfront dining terrace at sunset",
    benefits: ["Dinner on the sand, one evening", "120 min couples ritual"],
    validity: "Minimum 3 nights",
    ctaLabel: "View offer",
    href: "#booking",
  },
  {
    id: "early-booking",
    tag: "Early booking",
    badge: "Save 15%",
    title: "Book early, save 15%",
    description:
      "Reserve 60 days ahead and take 15% off the best available tariff.",
    image: "/images/hero/hero-beachfront.webp",
    alt: "Sunset beachfront at Robert’s Poem",
    benefits: ["Any room or villa", "Free date change once"],
    validity: "Book by 31/03/2027",
    ctaLabel: "View offer",
    href: "#booking",
  },
];
