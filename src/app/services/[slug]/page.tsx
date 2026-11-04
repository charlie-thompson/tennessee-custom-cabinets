import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LeadQuiz from "@/components/LeadQuiz";
import JsonLd from "@/components/JsonLd";
import FaqList from "@/components/site/FaqList";
import { PageHero, Section, H2, P, ProjectGrid, Eyebrow, ButtonLink, LinkList } from "@/components/site/ui";
import { services, getService } from "@/lib/services";
import { cities } from "@/lib/cities";
import { projectsForService } from "@/lib/projects";
import { business, SITE_URL } from "@/lib/business";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.metaTitle, description: service.metaDescription, images: [{ url: service.heroImage.src }] },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const work = projectsForService(service.slug).slice(0, 6);
  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          serviceType: service.name,
          description: service.metaDescription,
          url: `${SITE_URL}/services/${service.slug}`,
          provider: { "@id": `${SITE_URL}/#business` },
          areaServed: business.serviceCities.map((name) => ({ "@type": "City", name: `${name}, TN` })),
        }}
      />
      <PageHero
        eyebrow={service.eyebrow}
        title={service.h1}
        intro={service.intro}
        image={service.heroImage.src}
        imageAlt={service.heroImage.alt}
        crumbs={[
          { name: "Services", href: "/services" },
          { name: service.name, href: `/services/${service.slug}` },
        ]}
      >
        <div style={{ marginTop: "2rem" }}>
          <ButtonLink href="#consultation">Get a Free Consultation</ButtonLink>
        </div>
      </PageHero>

      <Section narrow>
        {service.sections.map((sec) => (
          <div key={sec.heading} style={{ marginBottom: "2.5rem" }}>
            <H2>{sec.heading}</H2>
            {sec.paragraphs.map((p, i) => (
              <P key={i}>{p}</P>
            ))}
          </div>
        ))}
      </Section>

      {work.length > 0 && (
        <Section tone="cream-dark">
          <Eyebrow>Recent Work</Eyebrow>
          <H2>{service.name} projects</H2>
          <ProjectGrid projects={work} />
          <div style={{ marginTop: "2.5rem" }}>
            <ButtonLink href="/projects" variant="outline">View All Projects</ButtonLink>
          </div>
        </Section>
      )}

      <Section narrow>
        <Eyebrow>Questions</Eyebrow>
        <H2>{service.name} FAQ</H2>
        <FaqList faqs={service.faqs} />
      </Section>

      <Section tone="dark">
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "3rem" }}>
          <LinkList
            light
            title="Areas we serve"
            links={cities.map((c) => ({ name: `Custom cabinets in ${c.name}`, href: `/custom-cabinets/${c.slug}` }))}
          />
          <LinkList
            light
            title="More services"
            links={[
              ...otherServices.map((s) => ({ name: s.name, href: `/services/${s.slug}` })),
              { name: "For builders & designers", href: "/builders" },
            ]}
          />
        </div>
      </Section>

      <LeadQuiz />
    </main>
  );
}
