const IMG_BASE =
  "https://tidewell.jwsuperthemes.com/beach/wp-content/uploads/sites/2/2026/10";

export const HERO_SLIDES = [
  {
    id: "lagoon",
    num: "01",
    tabLabel: "The lagoon",
    image: `${IMG_BASE}/tidewell-ec44924e31ecba01f51d949f99bcf066-scaled.jpg`,
    alt: "The lagoon at sunrise, villas along the shore",
    eyebrow: "Boutique beach resort, Lagoon Point",
    titleBefore: "Slow mornings by the lagoon, ",
    titleEm: "long evenings",
    titleAfter: " by the sea.",
    text: "33 rooms and private villas set between a quiet bay and a coconut grove.",
    primaryCta: { label: "Explore the resort", href: "#intro" },
    secondaryCta: { label: "Watch the film", href: "#intro", isVideo: true },
  },
  {
    id: "villas",
    num: "02",
    tabLabel: "Pool villas",
    image: `${IMG_BASE}/tidewell-5c1d89680b43b7da42ef00190363e8e9-scaled.jpg`,
    alt: "Pool villas lit up at dusk on the beach",
    eyebrow: "Pool villas, from $980 a night",
    titleBefore: "Your own pool, ",
    titleEm: "ten steps",
    titleAfter: " from the sand.",
    text: "6 villas with a plunge pool, an outdoor shower and a deck facing the lagoon.",
    primaryCta: { label: "See the villas", href: "#rooms" },
    secondaryCta: { label: "Compare rooms", href: "#rooms", isVideo: false },
  },
  {
    id: "dinners",
    num: "03",
    tabLabel: "Beach dinners",
    image: `${IMG_BASE}/tidewell-52f08b87e6621e36a9db3e6343c5ea0e-scaled.jpg`,
    alt: "Driftwood Kitchen terrace under string lights at sunset",
    eyebrow: "Driftwood Kitchen, open nightly",
    titleBefore: "Dinner by lantern light, ",
    titleEm: "feet in the sand.",
    titleAfter: "",
    text: "The morning catch, cooked over a wood fire. Tables on the beach from 18:30.",
    primaryCta: { label: "Reserve a table", href: "#booking" },
    secondaryCta: { label: "See the menu", href: "#dining", isVideo: false },
  },
  {
    id: "sail",
    num: "04",
    tabLabel: "Sunset sail",
    image: `${IMG_BASE}/tidewell-0de5b5e9c40d6b06990dcc59405e2793-scaled.jpg`,
    alt: "Catamaran sailing across the bay at golden hour",
    eyebrow: "Sunset sail, daily at 17:00",
    titleBefore: "The bay at ",
    titleEm: "golden hour,",
    titleAfter: " from our catamaran.",
    text: "Two and a half hours on the water with a skipper from the village, drinks on deck.",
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
        options: ["2 adults, 0 children", "2 adults, 1 child", "1 adult"],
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
        options: ["12:30", "13:30", "19:00", "20:00", "21:00"],
      },
      {
        id: "tableGuests",
        name: "guests",
        label: "Guests",
        type: "select",
        icon: "users",
        options: ["2 adults, 0 children", "2 adults, 1 child", "1 adult"],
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
          "Sea salt body scrub, 45 min",
          "Couples ritual, 120 min",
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
  phone: "+1 (305) 555-0142",
  href: "tel:+13055550142",
};

export const TODAY_AT_LAGOON = {
  title: "Today at Lagoon Point",
  facts: [
    { id: "sunrise", icon: "sunrise", label: "Sunrise", value: "06:58" },
    { id: "highTide", icon: "waves", label: "High tide", value: "09:14" },
    { id: "seaTemp", icon: "thermometer", label: "Sea", value: "26°C" },
    { id: "lowTide", icon: "tideLow", label: "Low tide", value: "15:27" },
    { id: "wind", icon: "wind", label: "Wind", value: "8 kn NE" },
    { id: "sunset", icon: "sunset", label: "Sunset", value: "18:42" },
  ],
};
