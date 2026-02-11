import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { LogoMarquee } from "@/components/logo-marquee";
import { ServicesSection } from "@/components/services-section";
import { AboutSection } from "@/components/about-section";
import { PortfolioSection } from "@/components/portfolio-section";
import { ExperienceSection } from "@/components/experience-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      <Navigation />
      <div id="home">
        <HeroSection />
      </div>
      <LogoMarquee />
      <div id="skills">
        <ServicesSection />
      </div>
      <div id="about">
        <AboutSection />
      </div>
      <div id="projects">
        <PortfolioSection />
      </div>
      <div id="experience">
        <ExperienceSection />
      </div>
      {/* <TestimonialsSection /> */}
      {/* <ArticlesSection /> */}
      <Footer />
    </main>
  );
}
