import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Building2, Users, Award, Stethoscope, Settings } from "lucide-react";
import heroImage from "@/assets/hero-consulting.jpg";

const Hero = () => {
  const highlights = [
    {
      icon: <Building2 className="h-6 w-6" />,
      title: "Hospital Planning & Feasibility",
      description: "Strategic planning for world-class healthcare facilities"
    },
    {
      icon: <Settings className="h-6 w-6" />,
      title: "Architecture & Equipment Planning", 
      description: "Comprehensive design and equipment integration"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Licensing & Accreditation",
      description: "NABH / NABL / JCI compliance and certification"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Recruitment & Training",
      description: "Expert staffing and professional development"
    },
    {
      icon: <Stethoscope className="h-6 w-6" />,
      title: "Hospital Operations & Commissioning",
      description: "Complete operational setup and launch"
    },
  ];

  return (
    <section id="home" className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Healthcare Consulting" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero/80"></div>
      </div>

      <div className="relative container mx-auto px-4 py-20 flex items-center min-h-screen">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          
          {/* Content Section */}
          <div className="text-white animate-fade-in">
            <div className="mb-6">
              <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                25+ Years of Healthcare Expertise
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              From Vision to 
              <span className="text-yellow-300"> Commission</span> – 
              Your End-to-End Hospital Consulting Partner
            </h1>
            
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
              Transform your healthcare vision into world-class hospitals, clinics, and diagnostic centers with our comprehensive consulting solutions.
            </p>

            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 rounded-xl shadow-medical group"
            >
              👉 Start Your Healthcare Project with Us
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Service Highlights Cards */}
          <div className="grid gap-4 animate-slide-up">
            {highlights.map((service, index) => (
              <Card 
                key={index} 
                className="bg-white/10 backdrop-blur-md border-white/20 p-4 hover:bg-white/15 transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 text-white">
                  <div className="bg-white/20 p-3 rounded-lg group-hover:bg-white/30 transition-colors">
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{service.title}</h3>
                    <p className="text-white/80 text-sm">{service.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;