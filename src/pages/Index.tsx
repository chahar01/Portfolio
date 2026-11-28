import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import ProjectsSection from "@/components/ProjectsSection";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import networkNodesBackground from "@/assets/network-nodes-background.png";

const Index = () => {
  return (
    <div
      className="portfolio-theme min-h-screen bg-fixed bg-cover bg-center"
      style={{ backgroundImage: `url(${networkNodesBackground})` }}
    >
      <Navigation />
      <Hero />
      <div className="bg-slate-950/80 backdrop-blur-sm">
        <About />
        <Skills />
        <ProjectsSection />
        <Certifications />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
