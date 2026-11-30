import type { Metadata } from "next";
import LeadQuiz from "@/components/LeadQuiz";
import FaqList from "@/components/site/FaqList";
import { PageHero, Section, Eyebrow, H2, P, ButtonLink } from "@/components/site/ui";
import { collections, comparison } from "@/lib/collections";
import { collectionFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: { absolute: "Custom and Semi-Custom Cabinet Collections | Tennessee Custom Cabinets" },
  description:
    "Two all-wood, American-made cabinet collections: Amish-built Signature Custom, and Select Semi-Custom at a more accessible price. Designed and installed in Williamson County.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our Collections"
        title="Two Collections. One Standard."
        intro="Every cabinet we install is all-wood and American-made, designed with you and installed by our team. Choose the collection that fits your project and your budget."
        image="/images/projects/kitchen-02.JPG"
        imageAlt="Kitchen with white painted perimeter cabinets, stained wood island with wine cubbies and copper range hood"
        crumbs={[{ name: "Collections", href: "/collections" }]}
      />

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "2.5rem" }}>
          {collections.map((c) => (
            <div
              key={c.slug}
              id={c.slug}
              style={{ border: "1px solid rgba(28,25,23,0.12)", padding: "2.5rem 2rem", backgroundColor: "white" }}
            >
              <Eyebrow>{c.tagline}</Eyebrow>
              <H2>{c.name}</H2>
              <P>{c.description}</P>
              <P>
                <strong style={{ fontWeight: 500, color: "var(--charcoal)" }}>Best for:</strong> {c.bestFor}
              </P>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="cream-dark" narrow>
        <Eyebrow>Side by Side</Eyebrow>
        <H2>What&apos;s the same, and what&apos;s different</H2>
        <div style={{ overflowX: "auto", marginTop: "2rem" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}>
            <thead>
              <tr>
                <th style={th}></th>
                {collections.map((c) => (
                  <th key={c.slug} style={{ ...th, fontFamily: "var(--font-serif)", fontSize: "1.2rem", fontWeight: 400, color: "var(--charcoal)" }}>
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label}>
                  <td style={{ ...td, fontWeight: 500, color: "var(--charcoal)" }}>{row.label}</td>
                  <td style={td}>{row.signature}</td>
                  <td style={td}>{row.select}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: "2.5rem" }}>
          <P>
            Not sure which is right for you? That&apos;s what the free in-home consultation is for. We&apos;ll look at
            your space, talk through how you use it and show you both options.
          </P>
          <ButtonLink href="#consultation">Get a Free Consultation</ButtonLink>
        </div>
      </Section>

      <Section narrow>
        <Eyebrow>Questions</Eyebrow>
        <H2>Choosing a collection</H2>
        <FaqList faqs={collectionFaqs} />
      </Section>

      <LeadQuiz />
    </main>
  );
}

const th: React.CSSProperties = {
  textAlign: "left",
  padding: "0.9rem 1rem",
  borderBottom: "1px solid rgba(28,25,23,0.2)",
};

const td: React.CSSProperties = {
  padding: "0.9rem 1rem",
  borderBottom: "1px solid rgba(28,25,23,0.08)",
  color: "var(--text-muted)",
  fontWeight: 300,
  verticalAlign: "top",
};
