export const SITE_INFO = {
  brandName: "Robert’s Poem",
  tagline: "Resort by the Beach",
  fullName: "Robert’s Poem – Resort by the Beach",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://robertspoem.example",
  seoDescription:
    "A boutique beachfront sanctuary along India’s coast featuring 33 serene rooms and private pool villas, sunset dining, and restorative Ayurvedic spa rituals at Robert’s Poem – Resort by the Beach.",
  address: "[Beachfront Road, Coastal Town, India – 000000]",
  locationLabel: "[Coastal Town, India]",
  phone: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  email: "stay@robertspoem.example",
  emailHref: "mailto:stay@robertspoem.example",
  directionsHref: "https://maps.google.com/?q=Coastal+Town+India",
  timezone: "IST",
  sunsetTime: "18:15 IST",
  sunriseTime: "06:12 IST",
  languages: ["EN", "HI"],
  preloaderDurationMs: 1500,
  copyright: "© 2026 Robert’s Poem – Resort by the Beach. All rights reserved.",
};

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export function formatDateDDMMYYYY(isoDate) {
  if (!isoDate || !isoDate.includes("-")) return isoDate || "";
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}
