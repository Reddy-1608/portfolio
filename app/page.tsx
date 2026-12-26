import { Hero } from "@/components/sections/Hero";
import { StatsRow } from "@/components/sections/StatsRow";
import { FeaturedCases } from "@/components/sections/FeaturedCases";
import { LabTeaser } from "@/components/sections/LabTeaser";
import { NotebookTeaser } from "@/components/sections/NotebookTeaser";
import { CtaBand } from "@/components/sections/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsRow />
      <FeaturedCases />
      <LabTeaser />
      <NotebookTeaser />
      <CtaBand />
    </>
  );
}
