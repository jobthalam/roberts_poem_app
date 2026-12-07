const IMG_BASE =
  "https://tidewell.jwsuperthemes.com/beach/wp-content/uploads/sites/2/2026/10";

export const INTRO_DATA = {
  eyebrow: "Welcome to Robert’s Poem",
  lead: "A small resort that keeps time with the tide: breakfast on the deck, a swim before lunch, and dinner where the sand meets the lantern light.",
  body: "Every room opens to the garden or the water. The staff know your name by the second morning, and the only schedule is the one you choose.",
  stats: [
    { id: "rooms", value: "33", label: "Rooms & villas", isAccent: false },
    { id: "beach", value: "400 m", label: "Private beachfront", isAccent: false },
    { id: "since", value: "2001", label: "Welcoming guests since", isAccent: true },
  ],
  cta: {
    label: "Our story",
    href: "/about",
  },
  manager: {
    name: "Claire Benson",
    role: "General manager, on site since 2012",
    avatar: `${IMG_BASE}/tidewell-12b60f21a9df0c9419e3c6e7ed86a636-150x150.jpg`,
  },
  tallPhoto: {
    src: `${IMG_BASE}/tidewell-64e4df83a22cae758c93306525cf45f0-1024x765.jpg`,
    alt: "Timber deck of an overwater villa at sunrise",
    caption: "Overwater deck, 06:58",
  },
  smallPhoto: {
    src: `${IMG_BASE}/tidewell-522fb47b0eb4e1a367d06dbb5a47528b-1024x572.jpg`,
    alt: "Linen bed and rattan headboard beside an open door to the lagoon",
    caption: "Garden Suite, morning",
  },
  badgeText: "Robert’s Poem · Resort by the Beach ·",
  award: {
    title: "Best Small Beach Resort",
    subtitle: "Slow Stays Awards, 2025",
  },
};
