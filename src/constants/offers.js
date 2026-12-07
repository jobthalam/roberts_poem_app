import { formatINR } from "@/constants/site";

const IMG_BASE =
  "https://tidewell.jwsuperthemes.com/beach/wp-content/uploads/sites/2/2026/10";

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
    image: `${IMG_BASE}/tidewell-e49b990e06f36b93c8496ced73fa92cf-1024x572.jpg`,
    alt: "Breakfast tray on a villa bed",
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
    image: `${IMG_BASE}/tidewell-ec61d7b989ddb94aa554dff8885e250d-1024x572.jpg`,
    alt: "Private dinner for two on the beach",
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
    image: `${IMG_BASE}/tidewell-4e7d52d4b4c515aba08067b6b297b460-1024x572.jpg`,
    alt: "Beach chairs and a parasol by the water",
    benefits: ["Any room or villa", "Free date change once"],
    validity: "Book by 31/03/2027",
    ctaLabel: "View offer",
    href: "#booking",
  },
];
