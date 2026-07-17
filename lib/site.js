export const SITE_URL = "https://www.stopforeclosurepa.com";
export const SITE_NAME = "Stop Foreclosures PA";
export const PHONE_DISPLAY = "(215) 392-8767";
export const PHONE_HREF = "tel:+12153928767";
export const PHONE_E164 = "+12153928767";

export const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  image: `${SITE_URL}/android-chrome-512x512.png`,
  telephone: PHONE_E164,
  description:
    "Licensed Pennsylvania cash home buyers helping families stop foreclosure since 2010. Cash offers in 24 hours, closings in as little as 7 days, serving all 67 PA counties.",
  areaServed: {
    "@type": "State",
    name: "Pennsylvania",
  },
  address: {
    "@type": "PostalAddress",
    addressRegion: "PA",
    addressCountry: "US",
  },
  priceRange: "$$",
  openingHours: "Mo-Su 00:00-24:00",
  slogan: "Stop Foreclosure in Pennsylvania — Get Relief with 3 Flexible Solutions",
};
