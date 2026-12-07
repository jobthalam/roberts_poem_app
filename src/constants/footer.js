import { SITE_INFO } from "@/constants/site";

export const FOOTER_BRAND = {
  name: SITE_INFO.brandName,
  logo: "/images/roberts-poem-logo.png",
  alt: SITE_INFO.fullName,
  description:
    "Robert’s Poem – Resort by the Beach. A boutique beachfront resort with 33 rooms and private villas on the Indian coast.",
};

export const FOOTER_CONTACT = {
  heading: "Contact",
  address: SITE_INFO.address,
  phone: SITE_INFO.phone,
  phoneHref: SITE_INFO.phoneHref,
  email: SITE_INFO.email,
  emailHref: SITE_INFO.emailHref,
  directionsLabel: "Get directions",
  directionsHref: SITE_INFO.directionsHref,
};

export const FOOTER_EXPLORE = {
  heading: "Explore",
  links: [
    { label: "Rooms", href: "#rooms" },
    { label: "Offers", href: "#offers" },
    { label: "Dining", href: "#dining" },
    { label: "Blog", href: "#journal" },
    { label: "Spa", href: "#wellness" },
    { label: "Gallery", href: "#gallery" },
    { label: "Experiences", href: "#experiences" },
    { label: "Contact", href: "#contact" },
  ],
};

export const FOOTER_NEWSLETTER = {
  heading: "Newsletter",
  text: "Seasonal offers, once a month.",
  placeholder: "Your email",
  consentPrefix: "I agree to the",
  privacyLabel: "Privacy Policy",
  privacyHref: "/privacy-policy",
};

export const FOOTER_BOTTOM = {
  copyright: SITE_INFO.copyright,
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "Tripadvisor", href: "https://tripadvisor.com" },
  ],
  legal: [
    { label: "Privacy", href: "/privacy-policy" },
    { label: "Booking terms", href: "/booking-terms" },
  ],
};
