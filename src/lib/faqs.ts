import { business } from "./business";
import type { Faq } from "@/components/site/FaqList";

const b = business;
const cities = b.serviceCities;
const cityList = `${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}`;

/** Site-wide FAQ. Answers are direct and short so answer engines can quote them. */
export const faqs: Faq[] = [
  {
    q: "How much do custom cabinets cost per linear foot in Nashville?",
    a: `We do not price by the linear foot, because every project is truly custom. ${b.pricing.policy} Cost is driven by the size and layout of the room, the wood, the door style, the finish, inset versus overlay construction, and hardware. Your itemized quote typically follows within ${b.facts.designQuoteTurnaround}.`,
  },
  {
    q: "What is your lead time for custom cabinets?",
    a: `After the free in-home consultation, we deliver a design and itemized quote in ${b.facts.designQuoteTurnaround}. Once you approve the design, production is ${b.leadTime.production}, followed by professional installation.`,
  },
  {
    q: "What is the difference between Amish-built and stock cabinets?",
    a: "Stock cabinets are mass-produced in fixed sizes, often from particle board, and fitted to a room with filler strips. Amish-built cabinets are made by hand by skilled craftsmen, built to the exact dimensions of your room from solid wood. The result is tighter fit, stronger construction and cabinetry that lasts for decades.",
  },
  {
    q: "What does \"all-wood\" cabinet construction mean?",
    a: "It means the cabinet boxes, shelves, drawers and doors are made from wood, with no particle board. All-wood cabinets hold screws and hinges better, resist sagging and stand up to moisture far better than particle board. Every cabinet we build uses all-wood construction.",
  },
  {
    q: "Do you install the cabinets?",
    a: "Yes. Professional installation is part of every project, from delivery through the final walkthrough. We also coordinate installation with builders and other trades on new construction.",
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
