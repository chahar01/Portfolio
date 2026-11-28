import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import profileImage from "@/assets/Rahul.jpg";
import networkNodesBackground from "@/assets/network-nodes-background.png";
const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-slate-950 text-white relative overflow-hidden">
      <img
        src={networkNodesBackground}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-slate-950/35" />
      {/* Decorative shapes */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
      
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-block">
              <span className="text-primary font-semibold text-lg">Hello, I'm</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Rahul Kumar
              <span className="block text-primary mt-2">Cyber Security Analyst</span>
            </h1>
            <p className="text-lg text-slate-200 max-w-xl">
              Currently pursuing MCA (Hons) in Cyber Security at Lovely Professional University, Punjab. 
              Passionate about digital security and building a career in protecting the digital world.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" onClick={() => scrollToSection("contact")}>
                Contact Me <ArrowRight className="ml-2" />
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="https://www.linkedin.com/in/rchahar001/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2" /> LinkedIn
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="https://github.com/chahar01" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2" /> View GitHub
                </a>
              </Button>
            </div>
            <div className="flex gap-4 pt-4">
              <a href="https://github.com/chahar01" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-primary transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="mailto:rahulsingh25chahar@gmail.com" className="text-slate-300 hover:text-primary transition-colors">
                <Mail className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/rchahar001/" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-primary transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div className="relative animate-slide-up">
            <div className="absolute inset-10 rounded-full bg-gradient-primary opacity-40 blur-3xl" />
            <div className="relative z-10">
              <div className="w-full max-w-md mx-auto aspect-square rounded-full overflow-hidden border-4 border-primary/90 shadow-medium flex items-center justify-center">
                <img 
                  src={profileImage} 
                  alt="Rahul Kumar - Cyber Security Analyst" 
                  className="w-full h-full object-cover object-top rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
