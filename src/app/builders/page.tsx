import type { Metadata } from "next";
import BuilderInquiry from "@/components/BuilderInquiry";
import JsonLd from "@/components/JsonLd";
import { PageHero, Section, H2, P, Eyebrow, LinkList } from "@/components/site/ui";
import { business, SITE_URL } from "@/lib/business";
import { cities } from "@/lib/cities";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: { absolute: "Trade Program for Builders | Tennessee Custom Cabinets" },
  description:
    "Amish-built custom and all-wood semi-custom cabinetry for builders and designers in Franklin and Williamson County. Trade pricing, one point of contact, coordinated schedules.",
  alternates: { canonical: "/builders" },
};

const f = business.facts;

const BENEFITS = [
  { title: "Trade Pricing", description: "Competitive rates structured around the way builders and contractors work." },
  { title: "Dedicated Rep", description: "One point of contact who knows your projects, your specs, and responds fast." },
  { title: "Reliable Lead Times", description: "Clear timelines, honest communication, and on-schedule delivery." },
  { title: "Design Support", description: "From rough plans to final specs, we help keep your builds on track." },
];

const STEPS = [
  {
    title: "Plan review",
    body: "Send plans and elevations as early as you have them. We review cabinet runs, appliance specifications and ceiling heights, and flag anything that affects framing, blocking, plumbing or electrical before it is built.",
  },
  {
    title: "Design with the designer",
    body: `We work alongside your interior designer or architect on door style, inset or overlay construction, finishes and hardware, and deliver a detailed layout with an itemized quote, typically within ${f.designQuoteTurnaround}. Your client can see the work in our showroom.`,
  },
  {
    title: "Field verify and build",
    body: `Once the design is approved and the site is ready, we verify dimensions in the field and build. After approval, production takes ${business.leadTime.production}, so we plan the start date around your drywall and trim schedule.`,
  },
  {
    title: "Deliver and install",
    body: "Delivery and professional installation are scheduled around the other trades, with one point of contact keeping your superintendent informed through the final walkthrough.",
  },
];

export default function BuildersPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Custom cabinetry trade program for builders and designers",
          serviceType: "Custom cabinetry",
          audience: { "@type": "BusinessAudience", audienceType: "Custom home builders, interior designers, architects" },
          url: `${SITE_URL}/builders`,
          provider: { "@id": `${SITE_URL}/#business` },
          areaServed: business.serviceCities.map((name) => ({ "@type": "City", name: `${name}, TN` })),
        }}
      />
      <PageHero
        eyebrow="For Builders & Designers"
        title="The Cabinet Partner for Custom Home Builders"
        intro="Amish-built, all-wood cabinetry for custom homes across Franklin and Williamson County, with trade pricing, one point of contact and schedules that respect yours."
        image="/images/projects/kitchen-05.JPG"
        imageAlt="Kitchen with light stained shaker cabinets, glass-front uppers and black and brass range hood over island"
        crumbs={[{ name: "For Builders", href: "/builders" }]}
      />

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: "4rem" }}>
          <div>
            <Eyebrow>Trade Program</Eyebrow>
            <H2>Built for the way builders work</H2>
            <P>
              We work alongside builders, developers, interior designers and architects on custom homes, estate
              renovations and spec builds. With {f.yearsExperience} years of experience, we know that cabinetry sits in
              the middle of the schedule: it depends on drywall and it holds up countertops, plumbing and trim. Our job
              is to make that part of the build predictable.
            </P>
            <P>
              Our Signature Custom collection is Amish-crafted with all-wood construction, Blum soft-close hinges and
              Blumotion drawer slides. Inset, furniture-grade detail and unlimited finishes mean the cabinetry can meet
              the standard your clients expect in a luxury home.
            </P>
            <P>
              For spec homes and projects with a set cabinet budget, our Select Semi-Custom collection offers all-wood,
              American-made cabinetry in a curated range of styles and finishes, with the same design support and
              installation.{" "}
              <a href="/collections" className="tcc-link">
                Compare our collections
              </a>
              .
            </P>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "1.5rem", alignContent: "start" }}>
            {BENEFITS.map((b) => (
              <div key={b.title} style={{ borderLeft: "2px solid var(--brass)", paddingLeft: "1.25rem" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: "1.35rem", color: "var(--charcoal)", marginBottom: "0.4rem" }}>
                  {b.title}
                </h3>
                <P>{b.description}</P>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="cream-dark">
        <Eyebrow>How It Works</Eyebrow>
        <H2>Timeline coordination, start to finish</H2>
        <ol className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "2rem 3rem", listStyle: "none", padding: 0, marginTop: "2rem" }}>
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <p style={{ fontFamily: "var(--font-serif)", fontSize: "2.25rem", fontWeight: 300, color: "var(--brass)", lineHeight: 1 }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: "1.4rem", color: "var(--charcoal)", margin: "0.5rem 0" }}>
                {s.title}
              </h3>
              <P>{s.body}</P>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark" id="trade-inquiry">
        <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: "3rem" }}>
          <div>
            <Eyebrow light>Trade Inquiry</Eyebrow>
            <H2 light>Tell us about your next build</H2>
            <P light>
              Share a few details and our builder team will follow up. Prefer email? Reach us at{" "}
              <a href={`mailto:${business.builderEmail}`} className="tcc-link tcc-link-light">
                {business.builderEmail}
              </a>{" "}
              or call{" "}
              <a href={business.phoneHref} className="tcc-link tcc-link-light">
                {business.phone}
              </a>
              .
            </P>
          </div>
          <div className="lg:col-span-2">
            <BuilderInquiry />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "3rem" }}>
          <LinkList title="Where we build" links={cities.map((c) => ({ name: `Custom cabinets in ${c.name}`, href: `/custom-cabinets/${c.slug}` }))} />
          <LinkList
            title="What we build"
            links={[...services.map((s) => ({ name: s.name, href: `/services/${s.slug}` })), { name: "Project gallery", href: "/projects" }]}
          />
        </div>
      </Section>
    </main>
  );
}
