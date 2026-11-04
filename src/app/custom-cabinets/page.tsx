import type { Metadata } from "next";
import LeadQuiz from "@/components/LeadQuiz";
import { PageHero, Section, H2, P, LinkList } from "@/components/site/ui";
import { cities } from "@/lib/cities";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: { absolute: "Service Areas | Custom Cabinets in Williamson County, TN" },
  description:
    "Tennessee Custom Cabinets serves Franklin, Leiper's Fork, College Grove, Brentwood, Thompson's Station, Santa Fe and nearby Middle Tennessee communities.",
  alternates: { canonical: "/custom-cabinets" },
};

export default function ServiceAreasPage() {
  const withPages = new Set(cities.map((c) => c.name));
  const others = [...business.serviceCities.filter((c) => !withPages.has(c)), ...business.secondaryCities];
  return (
    <main>
      <PageHero
        eyebrow="Service Areas"
        title="Custom Cabinets in Franklin & Williamson County"
        intro="Amish-built, all-wood cabinetry for estate homes, farmhouses and new custom builds across Williamson County and nearby."
        image="/images/projects/kitchen-12.JPG"
        imageAlt="Kitchen with white painted shaker cabinets, glass-panel uppers and arched window"
        crumbs={[{ name: "Service Areas", href: "/custom-cabinets" }]}
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "3rem" }}>
          <LinkList title="Area guides" links={cities.map((c) => ({ name: `Custom cabinets in ${c.name}`, href: `/custom-cabinets/${c.slug}` }))} />
          <div>
            <H2>Also serving</H2>
            <P>{others.join(", ")}.</P>
          </div>
        </div>
      </Section>
      <LeadQuiz />
    </main>
  );
}
