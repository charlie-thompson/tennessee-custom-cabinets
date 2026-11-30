import { business } from "./business";

/**
 * TCC sells two cabinet collections. Supplier names are never shown on the site.
 * - Signature Custom: Amish-built, fully custom.
 * - Select Semi-Custom: factory-built in the USA, all-wood, curated options, lower price.
 * "Amish" must only ever describe Signature.
 */
export type Collection = {
  slug: "signature" | "select";
  name: string;
  short: string;
  tagline: string;
  description: string;
  bestFor: string;
};

export const collections: Collection[] = [
  {
    slug: "signature",
    name: "Signature Custom",
    short: "Signature",
    tagline: "Amish-built. Fully custom.",
    description:
      "Built by hand by Amish craftsmen to the exact dimensions of your room. Any size, inset or overlay doors, furniture-grade details like turned legs and hood surrounds, and unlimited finishes.",
    bestFor: "Estate homes, statement kitchens and rooms where every detail is designed from scratch.",
  },
  {
    slug: "select",
    name: "Select Semi-Custom",
    short: "Select",
    tagline: "All-wood. American-made. More accessible.",
    description:
      "Built in the USA from all-wood construction, with a curated range of door styles, finishes and cabinet sizes that can be adjusted to fit your space. The same design help from our team, at a more accessible price.",
    bestFor: "Kitchens, baths and laundry rooms where quality matters and the budget is set.",
  },
];

/** Rows for the side-by-side comparison on /collections. */
export const comparison: { label: string; signature: string; select: string }[] = [
  { label: "Built by", signature: "Amish craftsmen, by hand", select: "American cabinetmakers" },
  { label: "Construction", signature: "All-wood", select: "All-wood" },
  { label: "Made in", signature: "USA", select: "USA" },
  { label: "Sizing", signature: "Built to any dimension", select: "Standard sizes, adjusted to fit" },
  { label: "Door styles", signature: "Inset, overlay or fully custom", select: "Curated selection of popular styles" },
  { label: "Production lead time", signature: business.leadTime.signature, select: business.leadTime.select },
  { label: "Finishes", signature: "Unlimited", select: "Curated paints and stains" },
  { label: "Soft-close doors and drawers", signature: "Yes", select: "Yes" },
  { label: "Limited lifetime warranty", signature: "Yes", select: "Yes" },
  { label: "Free consultation and design", signature: "Yes", select: "Yes" },
  { label: "Installation", signature: "Available, priced separately", select: "Available, priced separately" },
  { label: "Price", signature: "Premium", select: "More accessible" },
];

/** Form answer values. Keep in sync with LeadQuiz. */
export const COLLECTION_HELP = "Not sure, help me decide";
/** Budget answer that skips the collection question and routes to Select. */
export const SELECT_BUDGET = "Under $50k";
