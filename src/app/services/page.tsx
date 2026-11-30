import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import LeadQuiz from "@/components/LeadQuiz";
import { PageHero, Section, H2, P } from "@/components/site/ui";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: { absolute: "Custom Cabinetry Services | Tennessee Custom Cabinets" },
  description:
    "Amish-built, all-wood custom kitchens, bathroom vanities, closets, pantries, laundry rooms and built-ins for Franklin and Williamson County homes.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Custom Cabinetry for Every Room"
        intro="Amish-built, all-wood cabinetry with inset and furniture-grade detail, designed with you, with professional installation available."
        image="/images/projects/kitchen-05.JPG"
        imageAlt="Kitchen with light stained shaker cabinets, glass-front uppers and black and brass range hood"
        crumbs={[{ name: "Services", href: "/services" }]}
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "2.5rem" }}>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="tcc-card" style={{ textDecoration: "none", display: "block" }}>
              <div style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden" }}>
                <Image src={s.heroImage.src} alt={s.heroImage.alt} fill quality={80} className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div style={{ paddingTop: "1.25rem" }}>
                <H2>{s.name}</H2>
                <P>{s.intro}</P>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <LeadQuiz />
    </main>
  );
}
