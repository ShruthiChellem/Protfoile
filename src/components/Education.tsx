import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Calendar } from "lucide-react";

const Education = () => {
  const educationData = [
    {
      degree: "B.Tech (Electronics and Communication Engineering)",
      institution: "Kakatiya Institute of Technology Science for Women",
      university: "JNTUH",
      grade: "7.19 CGPA",
      year: "2023",
      type: "degree",
      color: "primary"
    },
    {
      degree: "Intermediate (MPC)",
      institution: "Alphores Junior College",
      grade: "94.5%",
      year: "2019",
      type: "intermediate",
      color: "accent"
    },
    {
      degree: "SSC",
      institution: "Board of Secondary Education",
      grade: "8.2 CGPA",
      year: "2017",
      type: "school",
      color: "tech"
    }
  ];

  const getIconByType = (type: string) => {
    switch (type) {
      case "degree":
        return <GraduationCap className="w-6 h-6" />;
      case "intermediate":
        return <Award className="w-6 h-6" />;
      default:
        return <GraduationCap className="w-6 h-6" />;
    }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return "from-primary to-primary/80 text-primary-foreground";
      case "accent":
        return "from-accent to-accent/80 text-accent-foreground";
      case "tech":
        return "from-tech to-tech/80 text-tech-foreground";
      default:
        return "from-primary to-primary/80 text-primary-foreground";
    }
  };

  return (
    <section id="education" className="py-20 section-padding">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Education</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Academic journey and achievements
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-6">
          {educationData.map((edu, index) => (
            <Card 
              key={index} 
              className="p-6 shadow-card hover:shadow-elegant transition-smooth animate-fade-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                {/* Icon and Grade */}
                <div className="lg:w-1/4 flex flex-col items-center lg:items-start">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${getColorClasses(edu.color)} mb-3`}>
                    {getIconByType(edu.type)}
                  </div>
                  <Badge variant="secondary" className="text-lg font-semibold px-4 py-2">
                    {edu.grade}
                  </Badge>
                </div>
                
                {/* Education Details */}
                <div className="lg:w-3/4 text-center lg:text-left">
                  <h3 className="text-xl font-semibold mb-2">{edu.degree}</h3>
                  <p className="text-lg text-muted-foreground mb-2">{edu.institution}</p>
                  {edu.university && (
                    <p className="text-muted-foreground mb-2">Affiliated to {edu.university}</p>
                  )}
                  <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Year of Completion: {edu.year}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        {/* Academic Highlights */}
        <div className="max-w-4xl mx-auto mt-12">
          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-semibold mb-6 text-center">Academic Highlights</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">7.19</div>
                <p className="text-muted-foreground">B.Tech CGPA</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">94.5%</div>
                <p className="text-muted-foreground">Intermediate Score</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-tech mb-2">8.2</div>
                <p className="text-muted-foreground">SSC CGPA</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;