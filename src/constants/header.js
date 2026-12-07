export const TOPBAR_DATA = {
  address: "27 Coral Bay Road, Lagoon Point, FL 33040",
  phoneLabel: "Reception 24h:",
  phone: "+1 (305) 555-0142",
  phoneHref: "tel:+13055550142",
  sunset: "Sunset tonight 18:42",
  email: "stay@tidewell.example",
  emailHref: "mailto:stay@tidewell.example",
  languages: ["EN", "FR", "DE"],
};

export const BRAND_DATA = {
  name: "Robert’s Poem",
  subtitle: "Resort by the Beach",
  logo: "/images/roberts-poem-logo.png",
  alt: "Robert’s Poem – Resort by the Beach",
  href: "/",
};

export const HEADER_CTA = {
  label: "Book a stay",
  href: "#booking",
};

export const NAV_ITEMS = [
  {
    id: "home",
    label: "Home",
    href: "/",
    isActive: true,
    type: "link",
  },
  {
    id: "rooms",
    label: "Rooms",
    href: "#rooms",
    type: "link",
  },
  {
    id: "experiences",
    label: "Experiences",
    href: "#experiences",
    type: "mega-columns",
    columns: [
      {
        heading: "By the water",
        href: "#experiences",
        links: [
          { label: "Reef snorkelling", href: "#experiences" },
          { label: "Sunset sail", href: "#experiences" },
          { label: "Mangrove kayak", href: "#experiences" },
        ],
      },
      {
        heading: "In town",
        href: "#experiences",
        links: [
          { label: "Walking tours", href: "#experiences" },
          { label: "Markets", href: "#experiences" },
          { label: "Museums", href: "#experiences" },
        ],
      },
    ],
    feature: {
      title: "Seasonal guide",
      desc: "What to do this month",
      href: "#experiences",
      img: "https://tidewell.jwsuperthemes.com/beach/wp-content/uploads/sites/2/2026/10/tidewell-7bc893372cb2186575ffb861f1da4c82-768x1029.jpg",
    },
  },
  {
    id: "about",
    label: "About",
    href: "#about",
    type: "link",
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact",
    type: "link",
  },
];
