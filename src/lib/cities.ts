import { TODO, isTodo, business, formatAddress } from "./business";

const QUOTE = business.facts.designQuoteTurnaround;
import type { Faq } from "@/components/site/FaqList";

/**
 * City landing pages at /custom-cabinets/[slug].
 * To add a city, append an entry here; routes, sitemap, nav and footer pick it up.
 *
 * Communities are service-area mentions only. Never imply partnership or
 * endorsement, never use their logos, and only name a community in a project
 * caption if a real project there exists in projects.ts.
 */
export interface City {
  slug: string;
  name: string;
  county: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  heroImage: { src: string; alt: string };
  sections: { heading: string; paragraphs: string[] }[];
  communities: string[];
  /** Service slugs to feature, most relevant first. */
  featuredServices: string[];
  nearby: string[];
  faqs: Faq[];
}

export const cities: City[] = [
  {
    slug: "franklin",
    name: "Franklin",
    county: "Williamson County",
    metaTitle: "Luxury Custom Cabinets in Franklin, TN | Amish-Built",
    metaDescription:
      "Amish-built, all-wood custom cabinets for Franklin, TN homes: historic renovations, estate homes and new custom builds. Free in-home consultation.",
    h1: "Luxury Custom Cabinets in Franklin, TN",
    intro:
      "Inset, furniture-grade cabinetry for Franklin homes, from restored houses near downtown to estate properties and new custom builds.",
    heroImage: {
      src: "/images/projects/kitchen-01.JPG",
      alt: "Kitchen island in sage green painted inset shaker cabinetry with brass pulls and white countertop",
    },
    sections: [
      {
        heading: "Cabinetry for every era of Franklin home",
        paragraphs: [
          "Franklin's housing spans more than a century. Close to Main Street, older homes carry original trim, tall ceilings and rooms that were never designed around a modern kitchen. Further out, estate neighborhoods and new custom builds ask for kitchens that can host a crowd and still feel warm on a Tuesday night. Our cabinetry is built for both.",
          "In older homes, custom work lets us fit cabinetry to walls that are not quite square and ceilings that are not quite level, and choose door profiles and finishes that respect the original architecture. Inset doors and painted face frames are a natural fit for historic interiors. In new construction we can be more expressive: stained islands, deep paint colors, paneled appliances and furniture-style details on legs.",
        ],
      },
      {
        heading: "Traditional neighborhoods and new custom builds",
        paragraphs: [
          "Traditional-style neighborhoods such as Westhaven favor classic architecture with modern floor plans, and cabinetry that looks like it belongs to the house rather than to a showroom. We design with that in mind, often carrying the same door style and finish from the kitchen into the butler's pantry, laundry room and primary bath so the house reads as one piece.",
          "On new custom homes we are glad to work directly with your builder and designer from the plans, so cabinetry, lighting and appliances are coordinated before drywall.",
        ],
      },
      {
        heading: "Starting your Franklin project",
        paragraphs: [
          `Every project starts with a free in-home consultation. We come to your Franklin home, take precise measurements and talk through how you want the space to work. Our team then delivers a detailed layout and itemized quote, typically within ${QUOTE}. After approval, your cabinetry is built from all-wood construction. Installation is priced separately: our team can install your cabinets, or your builder or installer can.`,
        ],
      },
    ],
    communities: ["Westhaven", TODO("additional Franklin communities")],
    featuredServices: ["custom-kitchen-cabinets", "built-ins", "bathroom-vanities"],
    nearby: ["leipers-fork", "brentwood", "thompsons-station"],
    faqs: [
      {
        q: "Do you work on historic homes in Franklin?",
        a: "Yes. Custom cabinetry is well suited to older homes because each piece is built to fit the actual walls and ceilings, and door styles can be chosen to suit the original architecture.",
      },
      {
        q: "Do you offer in-home consultations in Franklin?",
        a: "Yes. Consultations are free and take place in your home, where we measure the space and talk through your plans.",
      },
    ],
  },
  {
    slug: "leipers-fork",
    name: "Leiper's Fork",
    county: "Williamson County",
    metaTitle: "Custom Cabinets in Leiper's Fork, TN | Amish-Built",
    metaDescription:
      "Solid wood, Amish-built custom cabinetry for Leiper's Fork farmhouses, estate properties and new homes on acreage. Free in-home consultation.",
    h1: "Custom Cabinets in Leiper's Fork",
    intro:
      "Solid wood cabinetry with honest, handmade character for farmhouses, estate properties and new homes in the Leiper's Fork countryside.",
    heroImage: {
      src: "/images/projects/kitchen-07.JPG",
      alt: "Kitchen with black painted inset cabinets, brass pulls, and whitewashed brick range alcove with wood beam",
    },
    sections: [
      {
        heading: "Farmhouse character, built properly",
        paragraphs: [
          "Leiper's Fork is a small village set in rolling farmland southwest of Franklin, near the Natchez Trace. The homes here tend to be farmhouses, renovated older houses and new builds on acreage, often with exposed beams, brick, stone and reclaimed materials. Cabinetry in these houses needs to feel handmade and settled, not glossy or new.",
          "Amish craftsmanship suits that setting. Our cabinets are built by hand from solid wood, and stained finishes let real grain show through. Painted inset cabinets with brass or iron hardware, open shelving on stained brackets, and an island that looks like a farm table are all at home in Leiper's Fork kitchens.",
        ],
      },
      {
        heading: "Working with the house, not against it",
        paragraphs: [
          "Renovating an older farmhouse means working with walls that have moved and floors that are not level. Custom cabinetry is scribed to fit, so there are no awkward gaps. In new homes built with a traditional look, we can match cabinetry to reclaimed beams, plank ceilings and wide-board floors so the kitchen feels like it has always been there.",
          "Larger properties often include a mudroom, laundry or utility room that sees real outdoor use. We build those rooms in the same all-wood construction as the kitchen, because they work just as hard.",
        ],
      },
      {
        heading: "Consultations in the countryside",
        paragraphs: [
          `We are glad to come out to your property for a free in-home consultation. If you are building, bring your builder or designer into the conversation early so cabinetry, plumbing and lighting are planned together. You will receive a detailed layout and itemized quote, typically within ${QUOTE}.`,
        ],
      },
    ],
    communities: [TODO("Leiper's Fork communities / roads served")],
    featuredServices: ["custom-kitchen-cabinets", "built-ins", "bathroom-vanities"],
    nearby: ["franklin", "thompsons-station", "college-grove"],
    faqs: [
      {
        q: "Do you build farmhouse-style kitchens?",
        a: "Yes. Painted inset cabinets, stained islands, open shelving and furniture-style details are all common in the farmhouse kitchens we build.",
      },
      {
        q: "Will you travel to rural properties around Leiper's Fork?",
        a: "Yes. Leiper's Fork is part of our primary service area, and in-home consultations are free.",
      },
    ],
  },
  {
    slug: "college-grove",
    name: "College Grove",
    county: "Williamson County",
    metaTitle: "Custom Cabinets in College Grove, TN | Amish-Built",
    metaDescription:
      "Luxury Amish-built cabinetry for College Grove estate homes and new custom builds, coordinated with your builder and design review.",
    h1: "Custom Cabinets in College Grove",
    intro:
      "Luxury cabinetry for estate homes and new custom builds in southeastern Williamson County, coordinated with your builder from plans to install.",
    heroImage: {
      src: "/images/projects/kitchen-dining-01.JPG",
      alt: "Kitchen with light stained shaker cabinets, glass-front uppers, paired wine refrigerators and stone backsplash",
    },
    sections: [
      {
        heading: "Estate homes and golf communities",
        paragraphs: [
          "College Grove has changed from quiet farm country into one of the most sought-after addresses in Middle Tennessee. Much of the new construction is in planned golf and lifestyle communities such as The Grove and Troubadour, alongside custom estate homes on larger tracts. These are houses designed for entertaining, with open kitchens, scullery or prep kitchens, wine storage and outdoor living that flows from the main rooms.",
          "Cabinetry in homes like these is part of the architecture. Paneled refrigeration, wine walls with integrated refrigerators, glass-front uppers and full-height cabinetry to the ceiling are common. Our Amish-built, all-wood construction and inset detailing give those features the quality the rest of the house deserves.",
        ],
      },
      {
        heading: "New construction, coordinated",
        paragraphs: [
          "New construction means timing matters. We work alongside custom home builders, architects and interior designers, reviewing plans early so appliance specifications, lighting and plumbing line up with the cabinetry. Where a community has an architectural or design review process, that is between the owner, builder and community; our role is to deliver cabinetry that fits the approved plans and the schedule.",
          "One point of contact keeps the builder informed from design approval through delivery.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "Start with a free consultation at your home or, for projects under construction, with your builder on site or over the plans. A detailed layout and itemized quote typically follows within 5–7 business days.",
        ],
      },
    ],
    communities: ["The Grove", "Troubadour"],
    featuredServices: ["custom-kitchen-cabinets", "built-ins", "custom-closets"],
    nearby: ["franklin", "arrington", "brentwood"],
    faqs: [
      {
        q: "Do you work with builders in College Grove?",
        a: "Yes. We coordinate directly with custom home builders and designers on new construction, from plans through delivery, and our crew can install for an additional charge.",
      },
      {
        q: "Are you affiliated with The Grove or Troubadour?",
        a: "No. We serve homeowners and builders in and around those communities, but we are an independent cabinet company and are not affiliated with or endorsed by either community.",
      },
    ],
  },
  {
    slug: "brentwood",
    name: "Brentwood",
    county: "Williamson County",
    metaTitle: "Luxury Custom Cabinets in Brentwood, TN | Amish-Built",
    metaDescription:
      "Amish-built, all-wood custom kitchens, vanities and closets for Brentwood estate homes and renovations. Inset and furniture-grade detail.",
    h1: "Luxury Custom Cabinets in Brentwood, TN",
    intro:
      "Kitchen, bath and closet cabinetry for Brentwood estate homes, whether you are renovating an established house or building new.",
    heroImage: {
      src: "/images/projects/kitchen-02.JPG",
      alt: "Kitchen with white painted perimeter cabinets, stained wood island with wine cubbies and copper range hood",
    },
    sections: [
      {
        heading: "Renovating established estate homes",
        paragraphs: [
          "Brentwood is known for large lots, mature trees and established neighborhoods, including gated golf communities such as Governor's Club and estate neighborhoods such as Annandale. Many homes here were built with good bones and quality finishes, but the kitchens and baths reflect the era they were built in. Replacing that cabinetry is one of the most effective ways to bring a home up to date without changing what owners love about it.",
          "Renovation work is where custom cabinetry earns its keep. We build to the room as it exists, work around windows and structure, and can rework layouts to open a kitchen to the family room or add an island where there was none.",
        ],
      },
      {
        heading: "Kitchens, primary suites and closets",
        paragraphs: [
          "Projects in homes like these often extend beyond the kitchen. Primary bath vanities with makeup stations and linen towers, dressing-room closets with islands, and laundry and mudroom cabinetry are common additions. Designing them together keeps finishes consistent and simplifies scheduling.",
          "A two-tone approach works well in many of these homes, such as a painted perimeter with a stained island, or a fully stained kitchen with inset doors. With unlimited finish options and all-wood construction, the choice comes down to the house and your taste.",
        ],
      },
      {
        heading: "How we work in Brentwood",
        paragraphs: [
          `We start with a free in-home consultation, then deliver a detailed layout and itemized quote, typically within ${QUOTE}. Your cabinetry is built from all-wood construction. Installation is priced separately: our team can install your cabinets, or your builder or installer can. If you are working with a designer or contractor on a larger renovation, we coordinate with them directly.`,
        ],
      },
    ],
    communities: ["Governor's Club", "Annandale"],
    featuredServices: ["custom-kitchen-cabinets", "bathroom-vanities", "custom-closets"],
    nearby: ["franklin", "college-grove", "nolensville"],
    faqs: [
      {
        q: "Can you replace cabinets in an existing Brentwood home?",
        a: "Yes. We build to the room as it exists and can rework layouts during design.",
      },
      {
        q: "Do you coordinate with interior designers?",
        a: "Yes. We work directly with designers and contractors on larger renovations so cabinetry, finishes and schedules line up.",
      },
    ],
  },
  {
    slug: "thompsons-station",
    name: "Thompson's Station",
    county: "Williamson County",
    metaTitle: "Custom Cabinets in Thompson's Station, TN | Amish-Built",
    metaDescription:
      "Upgrade from builder-grade to Amish-built, all-wood custom cabinetry in Thompson's Station. Kitchens, baths, laundry and built-ins.",
    h1: "Custom Cabinets in Thompson's Station",
    intro:
      "All-wood custom cabinetry for new and recently built Thompson's Station homes, plus the farm properties that surround them.",
    heroImage: {
      src: "/images/projects/kitchen06.JPG",
      alt: "Kitchen corner of light stained shaker cabinets with crown molding, paneled refrigerator and double wall oven",
    },
    sections: [
      {
        heading: "Beyond builder-grade",
        paragraphs: [
          "Thompson's Station sits between Franklin and Spring Hill and has grown quickly, with new neighborhoods rising alongside the farmland that has defined the area for generations. Many homeowners here are in houses that are only a few years old, with builder-grade cabinetry that was chosen to hit a price rather than to last.",
          "Replacing that cabinetry with Amish-built, all-wood construction is one of the clearest upgrades you can make. Soft-close Blum hinges and Blumotion slides, real wood boxes instead of particle board, and finishes chosen for you rather than for the spec sheet change how the whole kitchen feels.",
        ],
      },
      {
        heading: "Building new? Talk to us early",
        paragraphs: [
          "If you are building a custom home in or around Thompson's Station, the best time to plan cabinetry is before drywall. We work with builders and designers from the plans, so blocking, lighting and appliance openings land where the cabinetry needs them.",
          "Farm properties and homes on acreage often call for a hard-working laundry or mudroom and a pantry with real capacity. We design those rooms with the same care as the kitchen.",
        ],
      },
      {
        heading: "The process",
        paragraphs: [
          `It begins with a free in-home consultation. You will receive a detailed layout and itemized quote, typically within ${QUOTE}, and your cabinetry is built from all-wood construction. Installation is priced separately: our team can install your cabinets, or your builder or installer can.`,
        ],
      },
    ],
    communities: [TODO("Thompson's Station communities served")],
    featuredServices: ["custom-kitchen-cabinets", "built-ins", "bathroom-vanities"],
    nearby: ["franklin", "spring-hill", "leipers-fork", "santa-fe"],
    faqs: [
      {
        q: "Can you replace builder-grade cabinets in a newer home?",
        a: "Yes. We build all-wood custom cabinetry to replace builder-grade cabinets in newer homes, fitted to your existing kitchen or reworked during design.",
      },
      {
        q: "Do you serve Thompson's Station?",
        a: "Yes. Thompson's Station is part of our primary service area in Williamson County, and in-home consultations are free.",
      },
    ],
  },
  {
    slug: "santa-fe",
    name: "Santa Fe",
    county: "Maury County",
    metaTitle: "Custom Cabinets in Santa Fe, TN | Tennessee Custom Cabinets",
    metaDescription:
      "Tennessee Custom Cabinets is based in Santa Fe, TN. Amish-built, all-wood custom cabinetry for local farmhouses and custom homes on acreage.",
    h1: "Custom Cabinets in Santa Fe, TN",
    intro:
      "Santa Fe is home base for Tennessee Custom Cabinets. We build Amish-crafted, all-wood cabinetry for our neighbors' farmhouses and custom homes.",
    heroImage: {
      src: "/images/projects/kitchen-pantry-01.JPG",
      alt: "Kitchen with medium brown stained shaker cabinets to the ceiling, black range hood and stone slab backsplash",
    },
    sections: [
      {
        heading: "Our home base",
        paragraphs: [
          "Tennessee Custom Cabinets is based on New Highway 7 in Santa Fe, in the rural northwest corner of Maury County. It is farm country, and the homes here are farmhouses, custom houses on acreage and renovations of older homes that have been in families for years.",
          `Our showroom is here too, at ${formatAddress()}. It is open ${business.hoursDisplay}, and it is the best place to see door styles, finishes and construction details in person.`,
          "Being local means we know the kinds of houses in this area and the way people live in them. Kitchens here need to handle real cooking and a full table, laundry rooms see mud and work clothes, and pantries actually get filled.",
        ],
      },
      {
        heading: "Built for country living",
        paragraphs: [
          "Our cabinetry is Amish-crafted with all-wood construction, so it stands up to daily use. Stained finishes that show real grain, painted shaker and inset doors, cabinets to the ceiling for storage, and hard-working laundry and mudroom cabinetry all suit Santa Fe-area homes.",
          "For older homes we scribe cabinetry to fit walls and floors that have settled over the years. For new homes we work with your builder from the plans.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          `Call us or request a free in-home consultation. We will measure, talk through your plans and deliver a detailed layout and itemized quote, typically within ${QUOTE}.`,
        ],
      },
    ],
    communities: [TODO("Santa Fe area communities / roads served")],
    featuredServices: ["custom-kitchen-cabinets", "built-ins", "custom-closets"],
    nearby: ["spring-hill", "thompsons-station", "leipers-fork", "franklin"],
    faqs: [
      {
        q: "Where is Tennessee Custom Cabinets located?",
        a: `We are based at ${formatAddress()}, and serve Franklin, Leiper's Fork, College Grove, Brentwood and the surrounding area.`,
      },
      {
        q: "Do you serve Columbia and Spring Hill too?",
        a: "Yes. Both are in our service area alongside Santa Fe and Williamson County.",
      },
    ],
  },
  {
    slug: "spring-hill",
    name: "Spring Hill",
    county: "Maury & Williamson Counties",
    metaTitle: "Custom Cabinets in Spring Hill, TN | Amish-Built",
    metaDescription:
      "Amish-built, all-wood custom cabinets for Spring Hill, TN homes. Kitchens, mudrooms, laundry and built-ins that replace builder-grade. Free consultation.",
    h1: "Custom Cabinets in Spring Hill, TN",
    intro:
      "All-wood custom cabinetry for busy Spring Hill households, built to handle daily family life and designed to look like it belongs in your home.",
    heroImage: {
      src: "/images/projects/kitchen-11.JPG",
      alt: "Kitchen with white painted shaker cabinets to the ceiling, built-in refrigerator, wall ovens and nickel knobs",
    },
    sections: [
      {
        heading: "Built for how families actually live",
        paragraphs: [
          "Spring Hill straddles the line between Maury and Williamson counties and has grown quickly. Most of its homes are newer, built for families, and they get used hard: school mornings, sports schedules, big Sunday dinners. Cabinetry here has to work every day, not just look good in photos.",
          "Our cabinets are Amish-crafted with all-wood construction, so drawers that get opened many times a day keep running smoothly on Blumotion slides, and doors on Blum soft-close hinges stay aligned. Real wood boxes hold up to spills and wet sponges far better than the particle board found in most production homes.",
        ],
      },
      {
        heading: "Drop zones, laundry and the rooms that keep a house running",
        paragraphs: [
          "In many Spring Hill homes, the biggest improvement is not the kitchen alone. A drop zone by the garage door with cubbies, hooks and closed storage, a laundry room with cabinets to the ceiling and a folding counter, or a pantry that actually holds a family's groceries can change how the whole house works. We design these rooms together with the kitchen so finishes and hardware carry through.",
          "Homework and office stations, coffee bars and beverage centers also fit well in family homes. Each is built to the space rather than chosen from a catalog.",
        ],
      },
      {
        heading: "Close to home",
        paragraphs: [
          `Spring Hill is close to our Santa Fe home base and showroom, where you can see door styles, finishes and construction details in person. Every project starts with a free in-home consultation, and you will receive a detailed layout and itemized quote, typically within ${QUOTE}.`,
        ],
      },
    ],
    communities: [TODO("Spring Hill communities served")],
    featuredServices: ["custom-kitchen-cabinets", "built-ins", "bathroom-vanities"],
    nearby: ["thompsons-station", "santa-fe", "franklin"],
    faqs: [
      {
        q: "Can you replace the builder-grade cabinets in my Spring Hill home?",
        a: "Yes. We build all-wood custom cabinetry fitted to your existing kitchen, or we can rework the layout during design.",
      },
      {
        q: "Can I see your cabinets in person before deciding?",
        a: `Yes. Our showroom is at ${formatAddress()}, open ${business.hoursDisplay}.`,
      },
    ],
  },
  {
    slug: "nolensville",
    name: "Nolensville",
    county: "Williamson County",
    metaTitle: "Custom Cabinets in Nolensville, TN | Amish-Built",
    metaDescription:
      "Amish-built, all-wood custom cabinetry for Nolensville homes, from historic-district houses to new builds near Brentwood. Free in-home consultation.",
    h1: "Custom Cabinets in Nolensville, TN",
    intro:
      "Solid wood cabinetry for Nolensville homes, balancing the town's small-town character with the space and function of newer construction.",
    heroImage: {
      src: "/images/projects/kitchen-10.JPG",
      alt: "Kitchen corner with charcoal painted shaker cabinets, floating stained shelves and white countertop",
    },
    sections: [
      {
        heading: "Small-town character, newer homes",
        paragraphs: [
          "Nolensville sits in northeastern Williamson County, between Brentwood and the rolling country to the south and east. The town has kept a historic core along Nolensville Road while new neighborhoods have filled in around it. That mix shows up in what owners ask for: warmth and character that fit the town, in houses with modern, open floor plans.",
          "Cabinetry is one of the best ways to bring that character into a newer home. Painted shaker or inset doors in a deep color, a stained island that reads like a piece of furniture, open shelving on wood brackets and cabinets to the ceiling with crown detail give a production floor plan the feel of a custom house.",
        ],
      },
      {
        heading: "Older homes and renovations",
        paragraphs: [
          "For older homes in and around the historic district, custom cabinetry is scribed to walls and floors that have settled over the years, so there are no awkward gaps or filler strips. Door profiles and finishes can be chosen to respect the original architecture rather than compete with it.",
          "If you are planning a larger renovation or an addition, we coordinate with your contractor and designer so cabinetry, plumbing and lighting are planned together.",
        ],
      },
      {
        heading: "How to start",
        paragraphs: [
          `Request a free in-home consultation. We will measure your Nolensville home, talk through how you use the space and deliver a detailed layout and itemized quote, typically within ${QUOTE}. Your cabinetry is built from all-wood construction. Installation is priced separately: our team can install your cabinets, or your builder or installer can.`,
        ],
      },
    ],
    communities: [TODO("Nolensville communities served")],
    featuredServices: ["custom-kitchen-cabinets", "bathroom-vanities", "built-ins"],
    nearby: ["brentwood", "college-grove", "franklin"],
    faqs: [
      {
        q: "Do you serve Nolensville?",
        a: "Yes. Nolensville is part of our Williamson County service area, and in-home consultations are free.",
      },
      {
        q: "Can custom cabinets make a newer home feel more custom?",
        a: "Yes. Door style, finish, crown detail and furniture-style islands are designed for your home, which gives a production floor plan the character of a custom house.",
      },
    ],
  },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);

/** Communities safe to display (TODO placeholders removed). */
export const displayCommunities = (c: City) => c.communities.filter((x) => !isTodo(x));
