import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, ShieldCheck, Terminal } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: ShieldCheck,
      title: "Cybersecurity Tools",
      description: "Security analysis, network monitoring, and web testing tools.",
      skills: ["Wireshark", "Burp Suite", "Maltego", "Scapy"],
      color: "primary",
    },
    {
      icon: Code2,
      title: "Programming & Databases",
      description: "Languages and databases used to build secure applications and tools.",
      skills: ["Python", "Java", "MySQL", "SQLite"],
      color: "accent",
    },
    {
      icon: Terminal,
      title: "Systems & Networking",
      description: "Foundational systems and networking knowledge for security work.",
      skills: ["Linux", "Network Security", "Packet Analysis", "ARP Monitoring"],
      color: "primary",
    },
    {
      icon: Database,
      title: "Development Tools",
      description: "Frameworks and tools used to develop dashboards and applications.",
      skills: ["Flask", "HTML", "CSS", "Android Studio", "Visual Studio"],
      color: "accent",
    },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="text-primary">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Core competencies and technical skills for cyber security and development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-[1600px] mx-auto">
          {skillCategories.map((skill, index) => (
            <Card 
              key={index} 
              className="p-6 hover:shadow-medium transition-all duration-300 hover:-translate-y-2 animate-slide-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-flex p-4 rounded-lg mb-4 ${skill.color === "primary" ? "bg-primary/10" : "bg-accent/10"} group-hover:scale-110 transition-transform duration-300`}>
                <skill.icon className={`w-8 h-8 ${skill.color === "primary" ? "text-primary" : "text-accent"}`} />
              </div>
              <h3 className="text-xl font-bold mb-3">{skill.title}</h3>
              <p className="text-muted-foreground mb-4">{skill.description}</p>
              <div className="flex flex-wrap gap-2">
                {skill.skills.map((item) => (
                  <Badge key={item} variant="outline" className="border-primary/30 text-primary">
                    {item}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
