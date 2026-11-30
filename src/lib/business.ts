/**
 * Single source of truth for business facts.
 *
 * HARD RULE: never invent facts here. Unknown values use the TODO() marker.
 * TODO values are omitted from JSON-LD and NAP rendering via isTodo(), but are
 * shown visibly in copy that cannot be written without them (e.g. FAQ pricing).
 */

export const TODO_PREFIX = "[TODO";

/** Marks a value that still needs real business data. */
export const TODO = (what: string) => `${TODO_PREFIX}: ${what}]`;

export const isTodo = (v: unknown): boolean =>
  typeof v === "string" && v.startsWith(TODO_PREFIX);

/** Returns the value, or undefined if it is a TODO placeholder. */
export const known = <T>(v: T): T | undefined => (isTodo(v) ? undefined : v);

export const SITE_URL = "https://tennesseecustomcabinets.com";

export const business = {
  name: "Tennessee Custom Cabinets",
  legalName: TODO("legal entity name (LLC/Inc.)"),
  tagline: "Luxury Amish-built, all-wood custom cabinetry",
  url: SITE_URL,
  logo: `${SITE_URL}/TN-custom-cabinets-logo.PNG`,
  image: `${SITE_URL}/images/projects/kitchen-04.JPG`,

  phone: "931-446-8034",
  phoneDisplay: "931.446.8034",
  phoneHref: "tel:9314468034",
  phoneE164: "+19314468034",

  email: "sandy@tennesseecustomcabinets.com",
  builderEmail: "sandy@tennesseecustomcabinets.com",

  address: {
    street: "3110 New Hwy 7",
    city: "Santa Fe",
    region: "TN",
    postalCode: "38482",
    country: "US",
  },

  geo: {
    latitude: 35.754783,
    longitude: -87.135955,
  },

  /** schema.org openingHours format, e.g. "Mo-Fr 08:00-17:00" */
  openingHours: ["Mo-Fr 08:00-17:00"] as string[],
  hoursDisplay: "Monday–Friday 8:00am–5:00pm, closed Saturday and Sunday",

  showroom: {
    hasShowroom: true, // Process.tsx already references the showroom
    sameAsBusinessAddress: true, // showroom is at the business address
  },

  /** Primary market first. Must match LocalBusiness areaServed. */
  serviceCities: [
    "Franklin",
    "Leiper's Fork",
    "College Grove",
    "Brentwood",
    "Thompson's Station",
    "Arrington",
    "Santa Fe",
    "Spring Hill",
    "Nolensville",
    "Columbia",
  ],
  /** Mentioned in copy only; not a primary target. */
  secondaryCities: ["Nashville"],
  primaryRegion: "Williamson County",

  social: {
    facebook: "https://www.facebook.com/profile.php?id=61581191876137",
    instagram: "https://instagram.com/tennesseecustomcabinets",
  },

  /** Facts already published on the site. */
  facts: {
    yearsExperience: "40+",
    construction: "All-wood construction, no particle board",
    craftsmanship: "Amish-crafted",
    hardware: ["Blum soft-close hinges", "Blumotion drawer slides"],
    finishes: "Unlimited finishes",
    designQuoteTurnaround: "5–7 business days",
    installation: "Professional installation available for an additional charge",
    consultation: "Free in-home consultation",
    // Confirmed by Sandy (Nov 2026): both collections carry a limited lifetime manufacturer warranty.
    warranty: "Limited lifetime warranty",
  },

  /** No dollar figures are published. Every project is quoted after a free in-home consultation. */
  pricing: {
    policy: "Every project is designed for your home and quoted after a free in-home consultation.",
    costDrivers: ["size and layout", "wood", "door style", "finish", "inset vs overlay construction", "hardware"],
  },
  leadTime: {
    // Confirmed by Scott (Nov 2026): Graber ~11 weeks, Kith 5-6 weeks.
    production: "about 11 weeks for Signature Custom and 5 to 6 weeks for Select Semi-Custom",
    signature: "about 11 weeks",
    select: "5 to 6 weeks",
    confirmed: true,
  },
  /** Do not list specific species; chosen per project. */
  materials: "All-wood construction, fully custom. Wood species, door style and finish are chosen per project.",

  reviews: {
    // Leave null until real review data exists. No rating schema is emitted while null.
    aggregate: null as null | { ratingValue: number; reviewCount: number },
  },
} as const;

export function formatAddress(): string {
  const a = business.address;
  const zip = known(a.postalCode);
  return `${a.street}, ${a.city}, ${a.region}${zip ? ` ${zip}` : ""}`;
}

export function cityToSlug(city: string): string {
  return city
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function localBusinessJsonLd() {
  const a = business.address;
  const lat = known(business.geo.latitude);
  const lng = known(business.geo.longitude);
  const hours = business.openingHours.filter((h) => !isTodo(h));
  const email = known(business.email);
  const rating = business.reviews.aggregate;

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${SITE_URL}/#business`,
    name: business.name,
    url: business.url,
    logo: business.logo,
    image: business.image,
    telephone: business.phoneE164,
    ...(email && { email }),
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.region,
      ...(known(a.postalCode) && { postalCode: a.postalCode }),
      addressCountry: a.country,
    },
    ...(lat && lng && {
      geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lng },
    }),
    areaServed: business.serviceCities.map((name) => ({
      "@type": "City",
      name: `${name}, TN`,
    })),
    ...(hours.length > 0 && { openingHours: hours }),
    sameAs: Object.values(business.social),
    ...(rating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: rating.ratingValue,
        reviewCount: rating.reviewCount,
      },
    }),
  };
}
