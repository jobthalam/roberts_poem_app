import { formatINR, SITE_INFO } from "@/constants/site";

export const HERO_SLIDES = [
  {
    id: "lagoon",
    num: "01",
    tabLabel: "The shore",
    image: "/images/hero/hero-beachfront.webp",
    alt: "Robert’s Poem – Resort by the Beach along the sunset shoreline",
    eyebrow: `Boutique beach resort, ${SITE_INFO.locationLabel}`,
    titleBefore: "Slow mornings by the shore, ",
    titleEm: "long evenings",
    titleAfter: " by the sea.",
    text: "33 rooms and private villas set between a quiet bay and lush coastal palms.",
    primaryCta: { label: "Explore the resort", href: "#intro" },
    secondaryCta: { label: "Watch the film", href: "#intro", isVideo: true },
  },
  {
    id: "villas",
    num: "02",
    tabLabel: "Pool villas",
    image: "/images/hero/hero-poolside.webp",
    alt: "Robert’s Poem poolside loungers and umbrellas overlooking the ocean at sunset",
    eyebrow: `Pool villas, from ${formatINR(22500)} a night`,
    titleBefore: "Your own pool, ",
    titleEm: "ten steps",
    titleAfter: " from the sand.",
    text: "6 villas with a plunge pool, an outdoor shower and a deck facing the sea.",
    primaryCta: { label: "See the villas", href: "#rooms" },
    secondaryCta: { label: "Compare rooms", href: "#rooms", isVideo: false },
  },
  {
    id: "dinners",
    num: "03",
    tabLabel: "Beach dinners",
    image: "/images/hero/hero-dining.webp",
    alt: "Robert’s Poem oceanfront dining terrace under warm lantern light at sunset",
    eyebrow: "Oceanfront Dining, open nightly",
    titleBefore: "Dinner by lantern light, ",
    titleEm: "feet in the sand.",
    titleAfter: "",
    text: "The morning catch, cooked with coastal spices over a wood fire. Tables from 18:30 IST.",
    primaryCta: { label: "Reserve a table", href: "#booking" },
    secondaryCta: { label: "See the menu", href: "#dining", isVideo: false },
  },
  {
    id: "sail",
    num: "04",
    tabLabel: "Sunset sail",
    image: "/images/hero/hero-facade.webp",
    alt: "Robert’s Poem – Resort by the Beach illuminated facade at dusk",
    eyebrow: "Sunset sail, daily at 17:00 IST",
    titleBefore: "The bay at ",
    titleEm: "golden hour,",
    titleAfter: " from our boat.",
    text: "Two hours on the water with local boatmen, refreshing drinks and sunset views.",
    primaryCta: { label: "Book the sail", href: "#experiences" },
    secondaryCta: { label: "All experiences", href: "#experiences", isVideo: false },
  },
];

export const BOOKING_MODES = [
  {
    id: "rooms",
    label: "Rooms & villas",
    submitLabel: "Check availability",
    fields: [
      { id: "checkIn", name: "check_in", label: "Check-in", type: "date", icon: "calendar", defaultValue: "2026-12-14" },
      { id: "checkOut", name: "check_out", label: "Check-out", type: "date", icon: "calendar", defaultValue: "2026-12-18" },
      {
        id: "guests",
        name: "guests",
        label: "Guests",
        type: "select",
        icon: "users",
        options: ["2 adults, 0 children", "2 adults, 1 child", "2 adults, 2 children", "1 adult"],
      },
      {
        id: "rooms",
        name: "rooms",
        label: "Rooms",
        type: "select",
        icon: "bed",
        options: ["1 room", "2 rooms", "3 rooms"],
      },
    ],
  },
  {
    id: "table",
    label: "Table booking",
    submitLabel: "Find a table",
    fields: [
      { id: "tableDate", name: "date", label: "Date", type: "date", icon: "calendar", defaultValue: "2026-12-14" },
      {
        id: "tableTime",
        name: "time",
        label: "Time",
        type: "select",
        icon: "clock",
        options: ["12:30 IST", "13:30 IST", "19:00 IST", "20:00 IST", "21:00 IST"],
      },
      {
        id: "tableGuests",
        name: "guests",
        label: "Guests",
        type: "select",
        icon: "users",
        options: ["2 adults, 0 children", "2 adults, 1 child", "2 adults, 2 children", "1 adult"],
      },
    ],
  },
  {
    id: "spa",
    label: "Spa treatment",
    submitLabel: "Find a time",
    fields: [
      { id: "spaDate", name: "date", label: "Date", type: "date", icon: "calendar", defaultValue: "2026-12-14" },
      {
        id: "treatment",
        name: "treatment",
        label: "Treatment",
        type: "select",
        icon: "flower",
        options: [
          "Robert’s Poem signature massage, 90 min",
          "Sea salt & coconut scrub, 45 min",
          "Couples Ayurvedic ritual, 120 min",
        ],
      },
      {
        id: "spaGuests",
        name: "guests",
        label: "Guests",
        type: "select",
        icon: "users",
        options: ["2 adults, 0 children", "2 adults, 1 child", "1 adult"],
      },
    ],
  },
];

export const BOOKING_BENEFITS = [
  "Best rate when you book direct",
  "Free cancellation up to 7 days before",
  "Breakfast and kayaks included",
];

export const BOOKING_HELP = {
  prefix: "Need a hand?",
  phone: SITE_INFO.phone,
  href: SITE_INFO.phoneHref,
};

export const TODAY_AT_LAGOON = {
  title: "Today by the Shore",
  facts: [
    { id: "sunrise", icon: "sunrise", label: "Sunrise", value: SITE_INFO.sunriseTime },
    { id: "highTide", icon: "waves", label: "High tide", value: "09:14 IST" },
    { id: "seaTemp", icon: "thermometer", label: "Sea", value: "28°C" },
    { id: "lowTide", icon: "tideLow", label: "Low tide", value: "15:27 IST" },
    { id: "wind", icon: "wind", label: "Wind", value: "8 kn SW" },
    { id: "sunset", icon: "sunset", label: "Sunset", value: SITE_INFO.sunsetTime },
  ],
};
