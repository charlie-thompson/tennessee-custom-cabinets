import type { Metadata } from "next";
import LeadQuiz from "@/components/LeadQuiz";
import JsonLd from "@/components/JsonLd";
import FaqList, { faqPageJsonLd, type Faq } from "@/components/site/FaqList";
import { PageHero, Section, H2, Eyebrow, LinkList } from "@/components/site/ui";
import { faqs } from "@/lib/faqs";
import { services } from "@/lib/services";
import { cities } from "@/lib/cities";

export const metadata: Metadata = {
  title: "Custom Cabinet FAQ",
  description:
    "Answers on custom cabinet pricing, lead time, Amish-built vs stock, all-wood construction, installation, service area and builder partnerships.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const serviceFaqs: { title: string; slug: string; faqs: Faq[] }[] = services.map((s) => ({
    title: s.name,
    slug: s.slug,
    faqs: s.faqs,
  }));
  // One FAQPage entity for the whole page, covering every question shown.
  const all = [...faqs, ...serviceFaqs.flatMap((s) => s.faqs)];

  return (
    <main>
      <JsonLd data={faqPageJsonLd(all)} />
      <PageHero
        eyebrow="FAQ"
        title="Custom Cabinet Questions, Answered"
        intro="Straight answers about cost, timing, construction and how we work, from a luxury custom cabinet maker serving Franklin and Williamson County."
        image="/images/projects/kitchen-08.JPG"
        imageAlt="Kitchen with black painted cabinets, glass-front uppers with X mullions and brass pulls"
        crumbs={[{ name: "FAQ", href: "/faq" }]}
      />
      <Section narrow>
        <Eyebrow>General</Eyebrow>
        <H2>Pricing, timing and construction</H2>
        <FaqList faqs={faqs} withJsonLd={false} />
      </Section>
      {serviceFaqs.map((s, i) => (
        <Section key={s.slug} narrow tone={i % 2 === 0 ? "cream-dark" : "cream"}>
          <Eyebrow>{s.title}</Eyebrow>
          <H2>{s.title} questions</H2>
          <FaqList faqs={s.faqs} withJsonLd={false} />
        </Section>
      ))}
      <Section tone="dark">
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "3rem" }}>
          <LinkList light title="Services" links={services.map((s) => ({ name: s.name, href: `/services/${s.slug}` }))} />
          <LinkList light title="Areas we serve" links={cities.map((c) => ({ name: `Custom cabinets in ${c.name}`, href: `/custom-cabinets/${c.slug}` }))} />
        </div>
      </Section>
      <LeadQuiz />
    </main>
  );
}
