import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Calendar, MapPin } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-20 section-padding">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional journey and key contributions
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 shadow-card hover:shadow-elegant transition-smooth">
            <div className="flex flex-col lg:flex-row lg:items-start gap-6">
              {/* Company Info */}
              <div className="lg:w-1/3">
                <div className="flex items-center gap-3 mb-3">
                  <Building className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-semibold">tech.at.core</h3>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>Sep 2024 - Mar 2025</span>
                </div>
                <Badge variant="secondary" className="mb-4">Software Intern</Badge>
              </div>
              
              {/* Experience Details */}
              <div className="lg:w-2/3">
                <h4 className="text-lg font-semibold mb-4 text-primary">
                  Key Responsibilities & Achievements
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Contributed to the <strong>Beeja project</strong>, assisting in the development of 
                      microservices-based HRMS applications
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Gained hands-on experience with <strong>Spring Boot</strong>, API development, 
                      and database integration
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Worked on enhancing <strong>RESTful web services</strong> and implementing 
                      efficient database queries
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Collaborated with teams to optimize <strong>system performance</strong> and 
                      debug application issues
                    </span>
                  </li>
                </ul>
                
                {/* Technologies Used */}
                <div className="mt-6">
                  <h5 className="font-semibold mb-3">Technologies Used</h5>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Spring Boot",
                      "REST API",
                      "MySQL",
                      "Microservices",
                      "Java",
                      "Database Integration"
                    ].map((tech) => (
                      <Badge key={tech} variant="outline" className="hover:bg-primary/10">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Certification */}
        <div className="max-w-4xl mx-auto mt-8">
          <Card className="p-6 bg-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Building className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Internship Completion Certificate</h3>
                <p className="text-muted-foreground">Software Developer Intern - tech.at.core</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Successfully completed internship focusing on Spring Boot, REST API development, 
              MySQL integration, and microservices architecture as part of the Beeja HRMS project.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;