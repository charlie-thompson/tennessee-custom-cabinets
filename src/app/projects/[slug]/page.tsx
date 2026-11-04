import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import LeadQuiz from "@/components/LeadQuiz";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, Section, H2, P, ProjectGrid, Eyebrow, ButtonLink, LinkList } from "@/components/site/ui";
import { projects, getProject, relatedProjects } from "@/lib/projects";
import { known, SITE_URL } from "@/lib/business";
import { getService } from "@/lib/services";
import { cities } from "@/lib/cities";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const where = known(project.city);
  return {
    title: where ? `${project.title} in ${where}, TN` : project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { images: [{ url: project.images[0].src, alt: project.images[0].alt }] },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  // Only show facts that are confirmed; TODO values stay in projects.ts.
  const facts = [
    { label: "Room", value: project.category },
    { label: "Door style", value: known(project.style) },
    { label: "Wood", value: known(project.wood) },
    { label: "Finish", value: known(project.finish) },
    { label: "Location", value: known(project.city) ? `${project.city}, TN` : undefined },
    { label: "Community", value: project.community },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  const related = relatedProjects(project);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: `${SITE_URL}/projects/${project.slug}`,
          image: project.images.map((i) => `${SITE_URL}${i.src}`),
          creator: { "@id": `${SITE_URL}/#business` },
        }}
      />
      <section style={{ backgroundColor: "var(--charcoal)", padding: "8rem 0 4rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
          <Breadcrumbs items={[{ name: "Projects", href: "/projects" }, { name: project.title, href: `/projects/${project.slug}` }]} />
          <Eyebrow light>{project.category} Project</Eyebrow>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 300,
              fontSize: "clamp(2.2rem, 5vw, 3.75rem)",
              lineHeight: 1.1,
              color: "white",
              marginBottom: "2.5rem",
            }}
          >
            {project.title}
          </h1>
          {project.images.map((img, i) => (
            <div key={img.src} style={{ position: "relative", aspectRatio: "3 / 2", marginBottom: "1rem" }}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority={i === 0}
                quality={88}
                sizes="(max-width: 1200px) 100vw, 1200px"
                style={{ objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
      </section>

      <Section narrow>
        <H2>About this project</H2>
        <P>{project.description}</P>
        {facts.length > 0 && (
          <dl
            className="grid grid-cols-2 sm:grid-cols-3"
            style={{ gap: "1.5rem", margin: "2rem 0", borderTop: "1px solid var(--cream-dark)", paddingTop: "1.5rem" }}
          >
            {facts.map((f) => (
              <div key={f.label}>
                <dt
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.6rem",
                    fontWeight: 500,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "var(--brass)",
                    marginBottom: "0.35rem",
                  }}
                >
                  {f.label}
                </dt>
                <dd style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "var(--charcoal)", margin: 0 }}>
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <ButtonLink href="#consultation">Start a Project Like This</ButtonLink>
        <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "2rem", marginTop: "3rem" }}>
          <LinkList
            title="Related services"
            links={project.services
              .map(getService)
              .filter((s) => s !== undefined)
              .map((s) => ({ name: s.name, href: `/services/${s.slug}` }))}
          />
          <LinkList
            title="Areas we serve"
            links={cities.slice(0, 4).map((c) => ({ name: `Custom cabinets in ${c.name}`, href: `/custom-cabinets/${c.slug}` }))}
          />
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="cream-dark">
          <Eyebrow>More Work</Eyebrow>
          <H2>Related projects</H2>
          <ProjectGrid projects={related} />
        </Section>
      )}

      <LeadQuiz />
    </main>
  );
}
