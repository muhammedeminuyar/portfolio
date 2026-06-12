import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { SimulationsPreview } from "@/components/home/SimulationsPreview";
import { AboutPreview } from "@/components/home/AboutPreview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <SimulationsPreview />
      <AboutPreview />
    </>
  );
}
