import { Card } from "@/components/ui/card";
import { MapPin, Calendar, Users, Globe } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 section-padding">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about creating innovative solutions and contributing to meaningful projects
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Personal Info */}
          <div className="space-y-6">
            <Card className="p-6 shadow-card hover:shadow-elegant transition-smooth">
              <h3 className="text-2xl font-semibold mb-4">Personal Information</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Born: December 7, 2001</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-primary" />
                  <span>Gender: Female</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-primary" />
                  <span>Nationality: Indian</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Nizamabad, Telangana</span>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 shadow-card hover:shadow-elegant transition-smooth">
              <h3 className="text-2xl font-semibold mb-4">Languages</h3>
              <div className="flex gap-4">
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full font-medium">English</span>
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full font-medium">Telugu</span>
              </div>
            </Card>
          </div>
          
          {/* Objectives */}
          <div>
            <Card className="p-8 shadow-card hover:shadow-elegant transition-smooth h-full">
              <h3 className="text-2xl font-semibold mb-6">Career Objectives</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                A highly motivated and detail-oriented Java Full Stack Developer, seeking opportunities 
                to apply my technical skills in challenging projects. I am passionate about creating 
                efficient, scalable solutions and collaborating with teams to deliver high-quality 
                software applications. My goal is to contribute to innovative projects while 
                continuously learning and growing in the field of software development.
              </p>
              
              <div className="mt-8">
                <h4 className="text-lg font-semibold mb-4">Key Strengths</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Strong problem-solving abilities</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Detail-oriented development approach</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Collaborative team player</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Continuous learning mindset</span>
                  </li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;