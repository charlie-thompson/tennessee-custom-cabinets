import { business } from "./business";
import type { Faq } from "@/components/site/FaqList";

export interface ServiceSection {
  heading: string;
  paragraphs: string[];
}

export interface Service {
  slug: string;
  name: string;
  /** Absolute <title>, under 60 chars. */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  intro: string;
  heroImage: { src: string; alt: string };
  sections: ServiceSection[];
  faqs: Faq[];
}

const f = business.facts;

export const services: Service[] = [
  {
    slug: "custom-kitchen-cabinets",
    name: "Custom Kitchen Cabinets",
    metaTitle: "Luxury Custom Kitchen Cabinets in Franklin, TN",
    metaDescription:
      "Amish-built, all-wood custom kitchen cabinets with inset and furniture-grade detail for Franklin, Brentwood and Williamson County homes.",
    h1: "Luxury Custom Kitchen Cabinets",
    eyebrow: "Kitchens",
    intro:
      "Amish-built, all-wood kitchen cabinetry designed around how you cook, gather and live, for estate homes and new custom builds across Williamson County.",
    heroImage: {
      src: "/images/projects/kitchen-04.JPG",
      alt: "Kitchen with dark stained cabinetry, black range hood with brass trim, and island on turned legs",
    },
    sections: [
      {
        heading: "A kitchen built like furniture",
        paragraphs: [
          "The kitchen is the hardest-working room in the house, and it is the first place stock cabinetry shows its age. Doors sag, finishes chip at the edges, and particle board boxes swell around the sink. Our kitchens are built differently. Our Signature Custom cabinets are Amish-crafted from solid wood, and both of our collections use all-wood construction throughout, so the boxes, shelves and drawers hold their shape for decades rather than years.",
          "That construction is what makes a furniture-grade kitchen possible. Islands can sit on turned legs, range walls can carry a full hood surround, and refrigerators and dishwashers can disappear behind matching panels. Each piece is built for your room rather than chosen from a catalog of standard widths, so filler strips and awkward gaps are designed out from the start.",
        ],
      },
      {
        heading: "Inset, shaker and the details that matter",
        paragraphs: [
          "Many of the luxury kitchens we build use inset doors, where the door sits flush inside the face frame instead of overlapping it. Inset is the traditional way fine cabinetry was made, and it is the clearest signal of quality in a kitchen because it leaves no room for error: every reveal around every door has to be even. We also build shaker, slab and mixed-style kitchens, and we pair them with soft-close Blum hinges and Blumotion drawer slides so the hardware matches the craftsmanship.",
          `Finish options are effectively unlimited. Painted perimeters with a stained island, deep tones like charcoal, black and sage, or a fully stained kitchen that lets the grain carry the room are all within reach. Wood species, door style and finish are chosen for each project.`,
        ],
      },
      {
        heading: "Designed with you, and with your builder",
        paragraphs: [
          "Every project begins with a free in-home consultation. We measure the space, talk through how you use the kitchen, and look at what is working and what is not. If you are building, we are glad to sit down with your builder, architect or interior designer and work from the plans.",
          `From there our team drafts a detailed layout and an itemized quote, typically within ${f.designQuoteTurnaround}. You will see door styles, finish samples and storage options before anything is built. Once the design is approved, the cabinetry is built. Installation is priced separately: our team can install your cabinets, or your builder or installer can.`,
        ],
      },
      {
        heading: "Storage that is planned, not added",
        paragraphs: [
          "Good kitchens feel calm because everything has a place. We plan drawer stacks for pots and pans near the range, tall pantry pullouts, appliance garages for coffee makers and mixers, paneled beverage and wine refrigeration, and glass-front uppers where you want to show off what you own. Those decisions are made during design, so the finished room looks intentional rather than retrofitted.",
          "If your kitchen opens into a butler's pantry, coffee bar or scullery, we design those spaces at the same time so materials and finishes carry through.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much do custom kitchen cabinets cost?",
        a: `Every project is truly custom, so there is no per-foot price list. We quote each project after a free in-home consultation. Cost is driven by the size and layout of the room, the wood, door style and finish, inset versus overlay construction, and hardware. Your itemized quote typically arrives within ${f.designQuoteTurnaround} of the consultation.`,
      },
      {
        q: "Do you build inset kitchen cabinets?",
        a: "Yes. Inset is one of the styles we build most often for luxury kitchens. We also build shaker, slab and mixed-style kitchens.",
      },
      {
        q: "How long does a custom kitchen take?",
        a: `Design and quote typically take ${f.designQuoteTurnaround}. After you approve the design, production takes ${business.leadTime.production}. Installation is priced separately if you'd like our team to handle it.`,
      },
    ],
  },
  {
    slug: "bathroom-vanities",
    name: "Bathroom Vanities",
    metaTitle: "Custom Bathroom Vanities in Franklin & Brentwood, TN",
    metaDescription:
      "Amish-built, all-wood custom bathroom vanities, linen towers and makeup stations for primary suites and guest baths across Williamson County.",
    h1: "Custom Bathroom Vanities",
    eyebrow: "Bathrooms",
    intro:
      "All-wood vanities, linen towers and makeup stations for primary suites, guest baths and powder rooms.",
    heroImage: {
      src: "/images/projects/bathroom-02.JPG",
      alt: "Bathroom double vanity in light stained wood with inset doors and drawers, brass pulls and veined stone top",
    },
    sections: [
      {
        heading: "Built for the wettest room in the house",
        paragraphs: [
          "Bathrooms are hard on cabinetry. Steam, splashes and daily cleaning are exactly what break down particle board and thin veneers. Our vanities are Amish-crafted with all-wood construction, so the box under your sink is as solid as the doors on the front. Soft-close Blum hinges and Blumotion slides keep everything quiet and aligned.",
          "Because each vanity is built for its space, we can work around plumbing, windows and sloped ceilings without resorting to filler panels.",
        ],
      },
      {
        heading: "Primary suites",
        paragraphs: [
          "A primary bath vanity is often the largest single piece of furniture in the suite, and we design it that way. Double vanities with a lowered makeup station between the sinks, tall linen towers with crown detail, and banks of drawers sized for hair tools and toiletries are all common requests. Inset and furniture-style vanities with legs or a toe kick that reads like a sideboard suit the estate homes we work in.",
          "We coordinate heights with you rather than defaulting to a standard. Many owners prefer a taller counter in the primary bath, and a seated makeup area needs a lower top and knee space. Those choices are made at the design stage.",
        ],
      },
      {
        heading: "Guest baths and powder rooms",
        paragraphs: [
          "Smaller rooms are where a custom vanity makes the biggest visual difference. A powder room vanity in a deep painted color or a rich stain becomes the focal point of the room. In guest baths we focus on practical storage: drawers instead of a single open cabinet, and organized space under the sink.",
          "If you are finishing several bathrooms at once, we can carry one style through the house or give each room its own character while keeping construction and hardware consistent.",
        ],
      },
      {
        heading: "How the process works",
        paragraphs: [
          `It starts with a free in-home consultation to measure and talk through the room. Our team then delivers a detailed layout and itemized quote, typically within ${f.designQuoteTurnaround}. After approval, your vanities are built. Installation is priced separately: our team can install your cabinets, or your builder or installer can. We work directly with homeowners and alongside builders, plumbers and tile installers on new construction and remodels.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Can you match my vanity to my kitchen cabinets?",
        a: "Yes. If we are building both, we can match door style, finish and hardware, or design the bath as a deliberate complement to the kitchen.",
      },
      {
        q: "Do you build makeup vanities and linen towers?",
        a: "Yes. Lowered makeup stations with knee space and full-height linen towers are common parts of the primary bath vanities we build.",
      },
      {
        q: "What does a custom vanity cost?",
        a: `Every project is truly custom, so there is no per-foot price list. We quote each project after a free in-home consultation. Cost is driven by the size and layout of the room, the wood, door style and finish, inset versus overlay construction, and hardware. Your itemized quote typically arrives within ${f.designQuoteTurnaround} of the consultation.`,
      },
    ],
  },
  {
    slug: "custom-closets",
    name: "Custom Closets",
    metaTitle: "Custom Closets & Dressing Rooms | Williamson County, TN",
    metaDescription:
      "All-wood custom walk-in closets and dressing rooms with islands, drawers and shoe storage, Amish-built for Franklin and Brentwood homes.",
    h1: "Custom Walk-In Closets & Dressing Rooms",
    eyebrow: "Closets",
    intro:
      "All-wood closet cabinetry built like fine furniture, with islands, drawers and display storage planned around your wardrobe.",
    heroImage: {
      src: "/images/projects/closet-01.JPG",
      alt: "Walk-in closet with light wood-grain slab cabinets, open shelving and a central island with blue-gray drawers",
    },
    sections: [
      {
        heading: "More than shelves and rods",
        paragraphs: [
          "Most closet systems are made of melamine-coated particle board that sags under the weight of a full wardrobe. Ours are built the same way as our kitchens: Amish-crafted, all-wood construction with real joinery and quality hardware. The result is a closet that feels like a dressing room and holds up to daily use for decades.",
          "In larger primary suites we often design the closet as its own room, with a center island topped in stone, glass-front cabinets for handbags and accessories, and lighting planned with the electrician.",
        ],
      },
      {
        heading: "Planned around what you own",
        paragraphs: [
          "Good closet design starts with an inventory. During the consultation we look at how much long hanging, short hanging, folded storage and shoe space you need, and how two people share the room. From there we lay out double-hang sections, adjustable shelves, drawer banks with dividers for jewelry and accessories, hampers, and full-height cabinets for out-of-season storage.",
          "Finishes follow the rest of the house. A closet can match the primary bath vanity, take on a lighter wood tone, or introduce a painted color on the island for contrast.",
          "Hardware matters as much here as in the kitchen. Soft-close Blum hinges and Blumotion drawer slides mean drawers full of folded clothes still close quietly and stay aligned, and closed cabinet doors keep dust off what you do not wear every week.",
        ],
      },
      {
        heading: "For new builds and existing homes",
        paragraphs: [
          "On new custom homes, the best results come from getting involved before drywall, so blocking, outlets and lighting land where the cabinetry needs them. We work with builders and designers to make that happen. In existing homes we can transform a builder-grade closet with cabinetry fitted to the existing walls and ceiling.",
          `As with every project, you start with a free in-home consultation and receive a detailed layout and itemized quote, typically within ${f.designQuoteTurnaround}. Installation is priced separately: our team can install your cabinets, or your builder or installer can.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Are your closets made of particle board?",
        a: "No. Our closet cabinetry uses the same all-wood construction as our kitchens and vanities. We do not use particle board.",
      },
      {
        q: "Can you add an island to my closet?",
        a: "In most walk-in closets with enough clearance, yes. We will confirm the space during the in-home consultation and design drawers and a top to suit.",
      },
      {
        q: "Do you work on closets in new construction?",
        a: "Yes. We prefer to coordinate with your builder before drywall so lighting, outlets and blocking are placed for the cabinetry.",
      },
    ],
  },
  {
    slug: "built-ins",
    name: "Built-Ins, Pantries & Laundry",
    metaTitle: "Custom Built-Ins, Pantries & Laundry Rooms | Franklin TN",
    metaDescription:
      "Amish-built custom pantries, laundry rooms, coffee bars, wine walls and built-ins in all-wood construction for Williamson County homes.",
    h1: "Custom Built-Ins, Pantries, Laundry Rooms & Coffee Bars",
    eyebrow: "Built-Ins",
    intro:
      "The rooms that make a house run: pantries, laundry and mudrooms, coffee bars and wine walls, all in all-wood cabinetry.",
    heroImage: {
      src: "/images/projects/laundry-01.JPG",
      alt: "Laundry room with stained shaker cabinets to the ceiling, dark stone counter and sink, and washer and dryer",
    },
    sections: [
      {
        heading: "Pantries and sculleries",
        paragraphs: [
          "A well-planned pantry takes pressure off the kitchen. We build walk-in pantries with full-height cabinets, pull-out shelves and counter space for small appliances, and butler's pantries that connect kitchen and dining room with display cabinetry and storage for serving pieces. In larger homes a scullery or prep kitchen with its own sink lets the main kitchen stay presentable while the work happens out of sight.",
        ],
      },
      {
        heading: "Laundry and mudrooms",
        paragraphs: [
          "Laundry rooms take as much abuse as kitchens, so we build them the same way: all-wood, Amish-crafted cabinetry with durable finishes. Typical features include cabinets to the ceiling, a counter over front-load machines for folding, a utility sink, hanging space for drying, and pull-out hampers. We have also built pet feeding stations and wash areas into laundry rooms.",
          "If the laundry room doubles as a mudroom, we can plan bench seating with drawers below and closed storage for the things that come in from outside.",
        ],
      },
      {
        heading: "Coffee bars, wine walls and entertaining",
        paragraphs: [
          "A coffee bar or beverage station is one of the most-used pieces in the house. We design them with drawers for supplies, outlets planned for machines, and open or glass-front shelving above. Wine walls with paneled or framed wine refrigeration and bar cabinetry for a basement or game room follow the same approach, with finishes that tie into the rest of the house.",
        ],
      },
      {
        heading: "Home offices and other built-ins",
        paragraphs: [
          "We also build cabinetry for home offices, where furniture-grade construction shows most clearly. Inset doors, face frames scribed to the wall and finishes matched to the trim give built-ins the look of original architecture rather than an addition. If you have another built-in in mind, bring it to the consultation and we will talk through it.",
          `Every built-in project starts with a free in-home consultation. You will receive a layout and itemized quote, typically within ${f.designQuoteTurnaround}, and installation is available for an additional charge.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Can you build a laundry room and a pantry as part of a kitchen project?",
        a: "Yes, and it is often the best approach. Designing them together keeps finishes and hardware consistent and simplifies scheduling.",
      },
      {
        q: "Do you build home office cabinetry?",
        a: "Yes. Home offices are one of the rooms we build for, alongside pantries, laundry rooms and coffee bars.",
      },
      {
        q: "Do you install built-ins?",
        a: "Yes, for an additional charge. Our team can install your built-ins, or your builder or installer can.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
