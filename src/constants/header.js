import { SITE_INFO } from "@/constants/site";

export const TOPBAR_DATA = {
  address: SITE_INFO.address,
  phoneLabel: "Reception 24h:",
  phone: SITE_INFO.phone,
  phoneHref: SITE_INFO.phoneHref,
  sunset: `Sunset tonight ${SITE_INFO.sunsetTime}`,
  email: SITE_INFO.email,
  emailHref: SITE_INFO.emailHref,
  languages: SITE_INFO.languages,
};

export const BRAND_DATA = {
  name: SITE_INFO.brandName,
  subtitle: SITE_INFO.tagline,
  logo: "/images/roberts-poem-logo.png",
  alt: SITE_INFO.fullName,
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
          { label: "Backwater kayak", href: "#experiences" },
        ],
      },
      {
        heading: "Local trail",
        href: "#experiences",
        links: [
          { label: "Heritage walks", href: "#experiences" },
          { label: "Spice & fish markets", href: "#experiences" },
          { label: "Coastal temples", href: "#experiences" },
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
