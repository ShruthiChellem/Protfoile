import { Card } from "@/components/ui/card";
import { Code, Database, Wrench, GitBranch } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="w-6 h-6" />,
      skills: ["Java (OOPs, Exception Handling, Multithreading, Java 8 features)"],
      color: "tech"
    },
    {
      title: "Frameworks & APIs",
      icon: <Wrench className="w-6 h-6" />,
      skills: ["Spring Boot", "RESTful APIs", "Spring Data JPA"],
      color: "accent"
    },
    {
      title: "Database Management",
      icon: <Database className="w-6 h-6" />,
      skills: ["SQL (CRUD operations, Joins)", "MongoDB", "MySQL"],
      color: "primary"
    },
    {
      title: "Tools & Platforms",
      icon: <GitBranch className="w-6 h-6" />,
      skills: ["Git", "Gradle", "Postman", "UiPath (RPA)"],
      color: "secondary"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "tech":
        return "from-tech to-tech/80 text-tech-foreground";
      case "accent":
        return "from-accent to-accent/80 text-accent-foreground";
      case "primary":
        return "from-primary to-primary/80 text-primary-foreground";
      default:
        return "from-muted to-muted/80 text-muted-foreground";
    }
  };

  return (
    <section id="skills" className="py-20 bg-secondary/30 section-padding">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Technical Skills</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive expertise in modern development technologies and tools
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card 
              key={category.title} 
              className="p-6 shadow-card hover:shadow-elegant transition-smooth animate-fade-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${getColorClasses(category.color)}`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="p-3 bg-muted/50 rounded-lg border-l-4 border-primary hover:bg-muted/70 transition-smooth"
                  >
                    <span className="font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
        
        {/* Additional Skills */}
        <div className="mt-12">
          <Card className="p-8 shadow-card">
            <h3 className="text-2xl font-semibold mb-6 text-center">Additional Expertise</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Microservices Architecture",
                "REST API Development", 
                "Database Integration",
                "System Performance Optimization",
                "Application Debugging",
                "Agile Development"
              ].map((skill, index) => (
                <div 
                  key={skill}
                  className="flex items-center gap-3 p-3 hover:bg-muted/50 rounded-lg transition-smooth"
                >
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;