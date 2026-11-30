import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import CraftStory from "@/components/CraftStory";
import Process from "@/components/Process";
import CollectionsBand from "@/components/CollectionsBand";
import BuilderSection from "@/components/BuilderSection";
import LeadQuiz from "@/components/LeadQuiz";
import FaqSection from "@/components/site/FaqSection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Gallery />
      <CraftStory />
      <CollectionsBand />
      <Process />
      <BuilderSection />
      <FaqSection />
      <LeadQuiz />
    </main>
  );
}
