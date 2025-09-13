import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Heart, GraduationCap, ArrowRight, Wrench, Users, Shield, Lightbulb, Globe, Award } from "lucide-react";
import hospitalImage from "@/assets/hospital-building.jpg";
import trainingImage from "@/assets/medical-training.jpg";

const CorePillars = () => {
  return (
    <section id="pillars" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Core Pillars</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Three fundamental pillars that define our approach to healthcare excellence
          </p>
        </div>

        <div className="space-y-20">
          
          {/* Building Pillar */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary p-4 rounded-xl">
                  <Building2 className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold">🏥 Building</h3>
                  <p className="text-muted-foreground">Designing the Future of Healthcare – One Facility at a Time</p>
                </div>
              </div>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                At Value Med, Building goes beyond construction—it means creating future-ready healthcare ecosystems. We collaborate with promoters, clinicians, and investors to design and construct facilities that are efficient, compliant, scalable, and patient-friendly.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {[
                  { icon: <Wrench className="h-5 w-5" />, text: "Hospital Master Planning & Concept Design" },
                  { icon: <Shield className="h-5 w-5" />, text: "Architectural Design & Engineering" },
                  { icon: <Lightbulb className="h-5 w-5" />, text: "MEP & Biomedical Engineering Integration" },
                  { icon: <Globe className="h-5 w-5" />, text: "Digital Health Infrastructure" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
                    <div className="text-primary">{item.icon}</div>
                    <span className="text-sm text-muted-foreground">{item.text}</span>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="group">
                Learn More About Building
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            
            <div className="animate-scale-in">
              <img 
                src={hospitalImage} 
                alt="Hospital Building" 
                className="rounded-2xl shadow-medical w-full"
              />
            </div>
          </div>

          {/* Caring Pillar */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 animate-scale-in">
              <Card className="p-8 bg-gradient-card shadow-medical">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-medical-green p-4 rounded-xl">
                      <Heart className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Patient-Centric Design</h3>
                      <p className="text-muted-foreground">Healing-focused environments</p>
                    </div>
                  </div>
                  
                  <div className="grid gap-4">
                    {[
                      "Global Safety & Quality Standards",
                      "Humanized Care Systems", 
                      "Staff Wellbeing Programs",
                      "Community Health Integration",
                      "Inclusive & Accessible Design"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-white/50 rounded-lg">
                        <Heart className="h-4 w-4 text-medical-green" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
            
            <div className="order-1 lg:order-2 animate-fade-in">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-medical-green p-4 rounded-xl">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold">🤝 Caring</h3>
                  <p className="text-muted-foreground">Putting Patients, People, and Communities at the Heart of Healthcare</p>
                </div>
              </div>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We believe that healthcare infrastructure must be compassionate, inclusive, and healing-focused. Our Caring pillar ensures that both clinical systems and human interactions prioritize patient well-being and staff satisfaction.
              </p>

              <p className="text-muted-foreground mb-8">
                At Value Med, care is strategic—we help you build healthcare institutions that treat people, not just conditions.
              </p>

              <Button variant="outline" className="group">
                Explore Caring Approach
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Education & Training Pillar */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-medical-teal p-4 rounded-xl">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold">🎓 Education & Training</h3>
                  <p className="text-muted-foreground">Empowering Healthcare Professionals with Knowledge, Skills, and Confidence</p>
                </div>
              </div>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We provide world-class education and upskilling pathways for healthcare professionals at all levels—equipping them with the competencies to thrive in modern, evidence-based clinical environments.
              </p>

              <div className="bg-secondary/30 p-6 rounded-xl mb-8">
                <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Award className="h-5 w-5 text-medical-teal" />
                  Postgraduate Medical Pathways (Beyond NEET-PG)
                </h4>
                
                <div className="grid md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                  {[
                    "MRCP (UK) – Membership of the Royal College of Physicians",
                    "MRCS (UK) – Membership of the Royal College of Surgeons", 
                    "MRCOG – Obstetrics and Gynaecology",
                    "MRCPCh – Paediatrics",
                    "MRCEM – Emergency Medicine",
                    "MRCPsych – Psychiatry",
                    "FRCR – Clinical Radiology",
                    "FRCR – Clinical Oncology"
                  ].map((course, index) => (
                    <div key={index} className="p-2 bg-white rounded border-l-2 border-l-medical-teal">
                      {course}
                    </div>
                  ))}
                </div>
              </div>

              <Button variant="outline" className="group">
                View Training Programs
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            
            <div className="animate-scale-in">
              <img 
                src={trainingImage} 
                alt="Medical Training" 
                className="rounded-2xl shadow-medical w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CorePillars;