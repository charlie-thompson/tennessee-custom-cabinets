import { business } from "./business";
import type { Faq } from "@/components/site/FaqList";

const b = business;
const cities = b.serviceCities;
const cityList = `${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}`;

/** Site-wide FAQ. Answers are direct and short so answer engines can quote them. */
export const faqs: Faq[] = [
  {
    q: "How much do custom cabinets cost per linear foot in Nashville?",
    a: `We do not price by the linear foot, because every project is different. ${b.pricing.policy} Cost is driven by the size and layout of the room, the wood, the door style, the finish, inset versus overlay construction, and hardware. Your itemized quote typically follows within ${b.facts.designQuoteTurnaround}.`,
  },
  {
    q: "What is your lead time for custom cabinets?",
    a: `After the free in-home consultation, we deliver a design and itemized quote in ${b.facts.designQuoteTurnaround}. Once you approve the design, production takes ${b.leadTime.production}. Installation, if you'd like us to handle it, is scheduled after delivery.`,
  },
  {
    q: "What is the difference between Amish-built and stock cabinets?",
    a: "Stock cabinets are mass-produced in fixed sizes, often from particle board, and fitted to a room with filler strips. Amish-built cabinets are made by hand by skilled craftsmen, built to the exact dimensions of your room from solid wood. The result is tighter fit, stronger construction and cabinetry that lasts for decades.",
  },
  {
    q: "What does \"all-wood\" cabinet construction mean?",
    a: "It means the cabinet boxes, shelves, drawers and doors are made from wood, with no particle board. All-wood cabinets hold screws and hinges better, resist sagging and stand up to moisture far better than particle board. Every cabinet we sell, in both our Signature Custom and Select Semi-Custom collections, uses all-wood construction.",
  },
  {
    q: "Do you offer a more affordable option than fully custom cabinets?",
    a: "Yes. Our Select Semi-Custom collection is all-wood and American-made, with a curated range of door styles, finishes and sizes, at a more accessible price than our Amish-built Signature Custom collection. Both include our design help. See our collections page for a side-by-side comparison.",
  },
  {
    q: "Do your cabinets come with a warranty?",
    a: "Yes. Both our Signature Custom and Select Semi-Custom collections are backed by a limited lifetime manufacturer's warranty. We'll walk you through the coverage details with your quote.",
  },
  {
    q: "Is installation included?",
    a: "No. Installation is a separate charge, so you can choose what works for your project. Our team can install your cabinets, or your builder or your own installer can. On new construction we coordinate with the builder and other trades either way.",
  },
  {
    q: "What areas do you serve?",
    a: `We serve ${cityList}, Tennessee, with a focus on Franklin and Williamson County. We also take projects in Nashville. Our showroom is at ${b.address.street}, ${b.address.city}, TN.`,
  },
  {
    q: "Do you work with builders and designers?",
    a: "Yes. Our trade program gives custom home builders, interior designers and architects trade pricing, a dedicated point of contact, design support and schedules coordinated with the build. Visit our builders page or contact our builder team to get started.",
  },
];

/** FAQs for /collections. */
export const collectionFaqs: Faq[] = [
  {
    q: "What is the difference between custom and semi-custom cabinets?",
    a: "Custom cabinets are built from scratch to any dimension and any design. Semi-custom cabinets start from a set of standard sizes, door styles and finishes, then get adjusted to fit your space. Our Signature Custom collection is fully custom and Amish-built. Our Select Semi-Custom collection is semi-custom and built by American cabinetmakers.",
  },
  {
    q: "Is the Select collection still all-wood?",
    a: "Yes. Both collections use all-wood construction with no particle board, soft-close doors and drawers, are made in the USA, and are backed by a limited lifetime manufacturer's warranty.",
  },
  {
    q: "Do both collections include design help?",
    a: "Yes. Whichever collection you choose, you get the free in-home consultation and a detailed design and itemized quote from our team. Installation is a separate charge for both: we can install, or your builder or installer can.",
  },
  {
    q: "How do I know which collection is right for my project?",
    a: "If you want inset doors, unusual sizes or furniture-grade details like turned legs and hood surrounds, Signature Custom is the right fit. If you want quality all-wood cabinetry in popular styles at a set budget, Select Semi-Custom is a great choice. Many homeowners decide during the free consultation, after seeing both.",
  },
];
