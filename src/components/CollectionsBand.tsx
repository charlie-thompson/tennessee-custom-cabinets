import { Section, Eyebrow, H2, P, ButtonLink } from "@/components/site/ui";
import { collections } from "@/lib/collections";

/** Homepage section introducing the two collections. */
export default function CollectionsBand() {
  return (
    <Section tone="cream-dark">
      <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 3rem" }}>
        <Eyebrow>Our Collections</Eyebrow>
        <H2>Two collections. One standard.</H2>
        <P>
          Every cabinet we offer is all-wood, American-made and backed by a limited lifetime warranty. Choose fully custom Amish craftsmanship, or a
          semi-custom collection at a more accessible price.
        </P>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "2rem", maxWidth: "960px", margin: "0 auto" }}>
        {collections.map((c) => (
          <div key={c.slug} style={{ backgroundColor: "white", padding: "2.25rem 2rem", borderTop: "2px solid var(--brass)" }}>
            <Eyebrow>{c.tagline}</Eyebrow>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: "1.6rem", color: "var(--charcoal)", marginBottom: "0.75rem" }}>
              {c.name}
            </h3>
            <P>{c.bestFor}</P>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
        <ButtonLink href="/collections" variant="outline">Compare the Collections</ButtonLink>
      </div>
    </Section>
  );
}
