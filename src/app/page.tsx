import { projects } from "@/data/projects";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FlagshipWorkSection } from "@/components/sections/FlagshipWorkSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { IndexSection } from "@/components/sections/IndexSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { BackendArchitectureSection } from "@/components/sections/BackendArchitectureSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  const flagship = projects[0];
  const moreProjects = projects.slice(1);

  return (
    <main>
      <HeroSection />
      <AboutSection />
      <FlagshipWorkSection project={flagship} />
      <SelectedWorkSection projects={moreProjects} />
      <IndexSection />
      <CapabilitiesSection />
      <BackendArchitectureSection />
      <ProcessSection />
      <ReviewsSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
