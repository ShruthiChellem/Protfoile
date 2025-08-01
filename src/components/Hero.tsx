import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img 
          src={heroBackground} 
          alt="Professional workspace" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 gradient-hero opacity-80"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white section-padding container-width">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Shruthi Chellem
          </h1>
          <p className="text-xl md:text-2xl font-light mb-4 animate-fade-in" style={{animationDelay: '0.2s'}}>
            Java Full Stack Developer
          </p>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{animationDelay: '0.4s'}}>
            A highly motivated and detail-oriented developer seeking opportunities to apply technical skills 
            in innovative projects and contribute to organizational growth.
          </p>
          
          {/* Contact Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-8 animate-fade-in" style={{animationDelay: '0.6s'}}>
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm transition-smooth"
              onClick={() => window.open('mailto:shruthichellem@gmail.com')}
            >
              <Mail className="w-5 h-5 mr-2" />
              Email
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm transition-smooth"
              onClick={() => window.open('tel:6305987443')}
            >
              <Phone className="w-5 h-5 mr-2" />
              Call
            </Button>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center gap-6 animate-fade-in" style={{animationDelay: '0.8s'}}>
            <a 
              href="#" 
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-smooth backdrop-blur-sm"
            >
              <Github className="w-6 h-6" />
            </a>
            <a 
              href="#" 
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-smooth backdrop-blur-sm"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;