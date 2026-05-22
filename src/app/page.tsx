import Landing from "@/components/sections/landing";
import About from "@/components/sections/about";
import Experience from "@/components/sections/experience";
import SkillsWrapper from "@/components/sections/skills-wrapper";
import Projects from "@/components/sections/projects";
import Achievements from "@/components/sections/achievements";
import ContactSection from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <main>
      <Landing />
      <About />
      <Experience />
      <Projects />
      <SkillsWrapper />
      <Achievements />
      <ContactSection />
      <Footer />
    </main>
  );
}
