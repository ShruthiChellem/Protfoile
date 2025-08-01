import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, ExternalLink, Github } from "lucide-react";

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-secondary/30 section-padding">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Innovative solutions and applications I've developed
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 shadow-card hover:shadow-elegant transition-smooth">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground rounded-lg">
                <Heart className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-2">Healthcare Management System</h3>
                <p className="text-muted-foreground mb-4">
                  A comprehensive healthcare application with doctor-patient interaction capabilities
                </p>
              </div>
            </div>
            
            {/* Project Description */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-3">Project Overview</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Developed a responsive <strong>Doctor-Patient login interface</strong> using 
                    HTML, CSS, and JavaScript
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Integrated <strong>SQL database</strong> to manage patient records and 
                    authentication systems
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Implemented secure user authentication and data management features
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Designed user-friendly interface for healthcare workflow management
                  </span>
                </li>
              </ul>
            </div>
            
            {/* Technologies */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  "Java",
                  "SQL",
                  "HTML5",
                  "CSS3",
                  "JavaScript",
                  "Database Design",
                  "Authentication"
                ].map((tech) => (
                  <Badge key={tech} variant="outline" className="hover:bg-accent/10">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
            
            {/* Key Features */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-3">Key Features</h4>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="p-3 bg-accent/5 rounded-lg border-l-4 border-accent">
                  <span className="font-medium">Responsive Design</span>
                  <p className="text-sm text-muted-foreground">Mobile-friendly interface</p>
                </div>
                <div className="p-3 bg-accent/5 rounded-lg border-l-4 border-accent">
                  <span className="font-medium">Secure Authentication</span>
                  <p className="text-sm text-muted-foreground">User login/logout system</p>
                </div>
                <div className="p-3 bg-accent/5 rounded-lg border-l-4 border-accent">
                  <span className="font-medium">Database Integration</span>
                  <p className="text-sm text-muted-foreground">SQL-based data management</p>
                </div>
                <div className="p-3 bg-accent/5 rounded-lg border-l-4 border-accent">
                  <span className="font-medium">Patient Records</span>
                  <p className="text-sm text-muted-foreground">Comprehensive record keeping</p>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button className="flex-1 sm:flex-none">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Project
              </Button>
              <Button variant="outline" className="flex-1 sm:flex-none">
                <Github className="w-4 h-4 mr-2" />
                Source Code
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;