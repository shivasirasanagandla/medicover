import { Card } from "@/components/ui/card";
import { 
  Search, 
  Building, 
  Shield, 
  Settings, 
  Users, 
  TrendingUp,
  CheckCircle,
  ArrowRight,
  FileText,
  Hammer,
  Award
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Search className="h-8 w-8" />,
      title: "Feasibility & Planning",
      color: "primary",
      items: [
        "Market Research & Demand Analysis",
        "Financial Feasibility & ROI Modeling", 
        "Strategic Investment Planning"
      ]
    },
    {
      icon: <Building className="h-8 w-8" />,
      title: "Hospital Architecture & Design",
      color: "medical-teal",
      items: [
        "Infrastructure Planning & Clinical Layouts",
        "Equipment Planning & Procurement Assistance",
        "Workflow & Space Optimization"
      ]
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Licensing & Accreditation", 
      color: "medical-green",
      items: [
        "Statutory Approvals & Regulatory Compliance",
        "NABH / NABL / JCI Accreditation Support",
        "Quality, Safety & SOP Implementation"
      ]
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Operations & Commissioning",
      color: "trust-blue",
      items: [
        "SOP & Process Development",
        "IT Infrastructure, HIS, EMR Integration", 
        "End-to-End Commissioning & Staff Orientation"
      ]
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Recruitment & Training",
      color: "primary",
      items: [
        "Senior Clinical & Management Hiring",
        "Paramedical & Support Staff Recruitment",
        "In-Service Training & Skill Development"
      ]
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Growth & Strategy",
      color: "medical-green",
      items: [
        "Branding, Positioning & Marketing Support",
        "Business Process Optimization",
        "Patient Experience & Retention Strategy"
      ]
    }
  ];

  const process = [
    {
      step: "1",
      title: "Conceptualization",
      description: "Feasibility study, market demand, investment strategy, and business model design.",
      icon: <FileText className="h-6 w-6" />
    },
    {
      step: "2", 
      title: "Design & Infrastructure",
      description: "Clinical and architectural planning, equipment mapping, and digital readiness.",
      icon: <Building className="h-6 w-6" />
    },
    {
      step: "3",
      title: "Execution & Implementation", 
      description: "On-site project execution, vendor coordination, infrastructure setup.",
      icon: <Hammer className="h-6 w-6" />
    },
    {
      step: "4",
      title: "Compliance & Accreditation",
      description: "Statutory licensing, NABH/NABL/JCI readiness, and SOPs.",
      icon: <Award className="h-6 w-6" />
    },
    {
      step: "5",
      title: "Hospital Commissioning",
      description: "Recruitment, training, systems setup, trial runs, and official launch.",
      icon: <Settings className="h-6 w-6" />
    },
    {
      step: "6",
      title: "Growth & Expansion", 
      description: "Operational excellence, brand visibility, patient loyalty, and scale-up strategy.",
      icon: <TrendingUp className="h-6 w-6" />
    }
  ];

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        
        {/* Services Grid */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive healthcare consulting solutions from concept to commissioning
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="p-8 hover:shadow-medical transition-all duration-300 group animate-fade-in border-l-4"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                borderLeftColor: `hsl(var(--${service.color}))`
              }}
            >
              <div className={`bg-${service.color}/10 p-4 rounded-xl mb-6 inline-block`}>
                <div className={`text-${service.color}`}>
                  {service.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              
              <ul className="space-y-3">
                {service.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-medical-green flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Our Process */}
        <div id="process" className="mb-16">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4">Our Process</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A systematic approach to healthcare project success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <Card 
                key={index} 
                className="p-6 text-center hover:shadow-card transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative mb-6">
                  <div className="bg-gradient-hero text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {step.step}
                  </div>
                  <div className="bg-primary/10 p-3 rounded-lg inline-block">
                    <div className="text-primary">
                      {step.icon}
                    </div>
                  </div>
                </div>
                
                <h4 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors">
                  {step.title}
                </h4>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Industries We Serve */}
        <div className="bg-white rounded-2xl p-8 shadow-card">
          <h3 className="text-2xl font-bold text-center mb-8">Industries We Serve</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Super-Specialty & Multi-Specialty Hospitals",
              "Diagnostic & Imaging Centers", 
              "Clinics & Polyclinics",
              "Day-Care & Ambulatory Centers",
              "Medical Colleges & Teaching Institutions",
              "Cardiac, Neuro, and Oncology Hospitals",
              "Gastroenterology & Urology Centers",
              "Mother & Child Hospitals",
              "Digital Health, Telemedicine & HIS Integration"
            ].map((industry, index) => (
              <div 
                key={index} 
                className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors group"
              >
                <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
                <span className="text-sm">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;