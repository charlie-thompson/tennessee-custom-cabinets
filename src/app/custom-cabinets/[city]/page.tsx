import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LeadQuiz from "@/components/LeadQuiz";
import JsonLd from "@/components/JsonLd";
import FaqList from "@/components/site/FaqList";
import { PageHero, Section, H2, P, ProjectGrid, Eyebrow, ButtonLink, LinkList } from "@/components/site/ui";
import { cities, getCity, displayCommunities } from "@/lib/cities";
import { getService } from "@/lib/services";
import { projects } from "@/lib/projects";
import { business, SITE_URL } from "@/lib/business";

interface PageProps {
  params: Promise<{ city: string }>;
}

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return {
    title: { absolute: city.metaTitle },
    description: city.metaDescription,
    alternates: { canonical: `/custom-cabinets/${city.slug}` },
    openGraph: { title: city.metaTitle, description: city.metaDescription, images: [{ url: city.heroImage.src }] },
  };
}

export default async function CityPage({ params }: PageProps) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const featured = city.featuredServices.map(getService).filter((s) => s !== undefined);
  const communities = displayCommunities(city);
  const nearby = city.nearby.map(getCity).filter((c) => c !== undefined);
  // Projects are shown as examples of our work, not as work in this city
  // (project cities are not yet confirmed in projects.ts).
  const work = projects
    .filter((p) => p.services.some((s) => city.featuredServices.includes(s)) && p.images[0].src !== city.heroImage.src)
    .filter((_, i) => i % 3 === cities.indexOf(city) % 3)
    .slice(0, 3);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Custom cabinets in ${city.name}, TN`,
          serviceType: "Custom cabinetry",
          description: city.metaDescription,
          url: `${SITE_URL}/custom-cabinets/${city.slug}`,
          provider: { "@id": `${SITE_URL}/#business` },
          areaServed: {
            "@type": "City",
            name: `${city.name}, TN`,
            containedInPlace: { "@type": "AdministrativeArea", name: `${city.county}, TN` },
          },
        }}
      />
      <PageHero
        eyebrow={`${city.name} · ${city.county}`}
        title={city.h1}
        intro={city.intro}
        image={city.heroImage.src}
        imageAlt={city.heroImage.alt}
        crumbs={[
          { name: "Service Areas", href: "/custom-cabinets" },
          { name: city.name, href: `/custom-cabinets/${city.slug}` },
        ]}
      >
        <div style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
          <ButtonLink href="#consultation">Get a Free Consultation</ButtonLink>
          <a href={business.phoneHref} className="tcc-link tcc-link-light" style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", borderBottom: "none", color: "var(--brass-light)" }}>
            {business.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <Section narrow>
        {city.sections.map((sec) => (
          <div key={sec.heading} style={{ marginBottom: "2.5rem" }}>
            <H2>{sec.heading}</H2>
            {sec.paragraphs.map((p, i) => (
              <P key={i}>{p}</P>
            ))}
          </div>
        ))}

        {communities.length > 0 && (
          <div style={{ borderTop: "1px solid var(--cream-dark)", paddingTop: "2rem" }}>
            <Eyebrow>Communities we serve</Eyebrow>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 0.75rem", display: "flex", flexWrap: "wrap", gap: "0.5rem 1.75rem" }}>
              {communities.map((c) => (
                <li key={c} style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem", color: "var(--charcoal)" }}>
                  {c}
                </li>
              ))}
              <li style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem", color: "var(--text-muted)" }}>
                and throughout {city.name}
              </li>
            </ul>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", fontWeight: 300, color: "var(--text-muted)" }}>
              Listed as service areas only. Tennessee Custom Cabinets is independent and not affiliated with or endorsed by these communities.
            </p>
          </div>
        )}
      </Section>

      <Section tone="cream-dark">
        <Eyebrow>What we build in {city.name}</Eyebrow>
        <H2>Services</H2>
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "2rem", marginBottom: work.length ? "4rem" : 0 }}>
          {featured.map((s) => (
            <div key={s.slug}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: "1.4rem", color: "var(--charcoal)", marginBottom: "0.5rem" }}>
                {s.name}
              </h3>
              <P>{s.intro}</P>
              <ButtonLink href={`/services/${s.slug}`} variant="outline">Learn More</ButtonLink>
            </div>
          ))}
        </div>
        {work.length > 0 && (
          <>
            <H2>Examples of our work</H2>
            <ProjectGrid projects={work} />
          </>
        )}
      </Section>

      <Section narrow>
        <Eyebrow>Questions</Eyebrow>
        <H2>Custom cabinets in {city.name}: FAQ</H2>
        <FaqList faqs={city.faqs} />
      </Section>

      <Section tone="dark">
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "3rem" }}>
          <LinkList
            light
            title="Nearby areas"
            links={nearby.map((c) => ({ name: `Custom cabinets in ${c.name}`, href: `/custom-cabinets/${c.slug}` }))}
          />
          <LinkList
            light
            title="Explore"
            links={[
              { name: "All projects", href: "/projects" },
              { name: "For builders & designers", href: "/builders" },
              { name: "Cabinet FAQ", href: "/faq" },
            ]}
          />
        </div>
      </Section>

      <LeadQuiz />
    </main>
  );
}
