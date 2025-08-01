import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Download } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "shruthichellem@gmail.com",
      action: () => window.open('mailto:shruthichellem@gmail.com'),
      color: "primary"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Phone",
      value: "6305987443",
      action: () => window.open('tel:6305987443'),
      color: "accent"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: "Address",
      value: "H.no: 1-46, Kondur(vlg), Sirikonda(mdl), Nizamabad-503305",
      action: null,
      color: "tech"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return "from-primary to-primary/80 text-primary-foreground hover:shadow-primary/20";
      case "accent":
        return "from-accent to-accent/80 text-accent-foreground hover:shadow-accent/20";
      case "tech":
        return "from-tech to-tech/80 text-tech-foreground hover:shadow-tech/20";
      default:
        return "from-primary to-primary/80 text-primary-foreground hover:shadow-primary/20";
    }
  };

  return (
    <section id="contact" className="py-20 bg-secondary/30 section-padding">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to discuss opportunities and collaborate on exciting projects
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((contact, index) => (
              <Card 
                key={contact.label}
                className={`p-6 shadow-card hover:shadow-elegant transition-smooth cursor-pointer ${
                  contact.action ? 'hover:scale-105' : ''
                }`}
                onClick={contact.action || undefined}
              >
                <div className="text-center">
                  <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${getColorClasses(contact.color)} mb-4 shadow-lg`}>
                    {contact.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{contact.label}</h3>
                  <p className="text-muted-foreground break-words">{contact.value}</p>
                </div>
              </Card>
            ))}
          </div>
          
          {/* CTA Section */}
          <Card className="p-8 text-center shadow-card">
            <h3 className="text-2xl font-semibold mb-4">Let's Work Together</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              I'm always interested in new opportunities, challenging projects, and meaningful collaborations. 
              Whether you have a project in mind or just want to connect, I'd love to hear from you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="gradient-primary shadow-elegant hover:shadow-glow transition-smooth"
                onClick={() => window.open('mailto:shruthichellem@gmail.com')}
              >
                <Mail className="w-5 h-5 mr-2" />
                Send Email
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="hover:bg-primary/10 transition-smooth"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </Button>
            </div>
          </Card>
          
          {/* Declaration */}
          <Card className="p-6 mt-8 bg-muted/30">
            <h4 className="font-semibold mb-2">Declaration</h4>
            <p className="text-sm text-muted-foreground italic">
              I hereby state that all above furnished information is true and correct to the best of my 
              knowledge and belief.
            </p>
            <p className="text-sm font-medium mt-2">- Shruthi Chellem</p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;