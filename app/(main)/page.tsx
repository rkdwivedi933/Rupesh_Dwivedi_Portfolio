import AboutSection from "../components/home/AboutSection";
import ContactCTA from "../components/home/ContactCTA";

import HeroSection1 from "../components/home/HeroSection1";
import ProjectsSection from "../components/home/ProjectsSection";
import ServicesSection from "../components/home/ServicesSection";
import SkillsSection from "../components/home/SkillsSection";

export default function HomePage() {
  return (
    <div>
      <HeroSection1 />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactCTA />
    </div>
  );
}
