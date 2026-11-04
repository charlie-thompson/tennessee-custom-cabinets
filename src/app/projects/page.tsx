import type { Metadata } from "next";
import LeadQuiz from "@/components/LeadQuiz";
import { PageHero, Section, H2, P, ProjectGrid, Eyebrow } from "@/components/site/ui";
import { projects, type ProjectCategory } from "@/lib/projects";

export const metadata: Metadata = {
  title: { absolute: "Custom Cabinet Projects | Tennessee Custom Cabinets" },
  description:
    "Amish-built, all-wood custom cabinetry projects: kitchens, bath vanities, closets, laundry rooms, pantries and built-ins for Williamson County homes.",
  alternates: { canonical: "/projects" },
};

const GROUPS: { category: ProjectCategory; heading: string }[] = [
  { category: "Kitchen", heading: "Kitchens, pantries & bars" },
  { category: "Bathroom", heading: "Bathroom vanities" },
  { category: "Closet", heading: "Closets" },
  { category: "Laundry", heading: "Laundry rooms" },
];

export default function ProjectsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our Work"
        title="Custom Cabinet Projects"
        intro="Inset, shaker and furniture-style cabinetry, built by hand from solid wood and installed in homes across Franklin and Williamson County."
        image="/images/projects/kitchen-07.JPG"
        imageAlt="Kitchen with black painted inset cabinets, brass pulls, and brick range alcove"
        crumbs={[{ name: "Projects", href: "/projects" }]}
      />
      {GROUPS.map((g, i) => {
        const items = projects.filter((p) => p.category === g.category);
        if (items.length === 0) return null;
        return (
          <Section key={g.category} tone={i % 2 === 0 ? "cream" : "cream-dark"}>
            <Eyebrow>{g.category}</Eyebrow>
            <H2>{g.heading}</H2>
            <P>{items.length} {items.length === 1 ? "project" : "projects"}</P>
            <ProjectGrid projects={items} />
          </Section>
        );
      })}
      <LeadQuiz />
    </main>
  );
}
