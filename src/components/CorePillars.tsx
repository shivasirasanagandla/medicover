import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Building2, Heart, GraduationCap, ArrowRight, Wrench, Users, Shield, Lightbulb, Globe, Award, Info, Sparkles, Zap } from "lucide-react";
import hospitalImage from "@/assets/hospital-building.jpg";
import trainingImage from "@/assets/medical-training.jpg";

const CorePillars = () => {
  return (
    <section id="pillars" className="py-20 bg-background hospital-bg-grid relative overflow-hidden">
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full mb-6 shadow-lg">
            <Sparkles className="h-5 w-5" />
            <span className="font-semibold">Core Foundation</span>
          </div>
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-medical-teal to-medical-green bg-clip-text text-transparent">
            Our Core Pillars
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Three fundamental pillars that define our approach to healthcare excellence
          </p>
        </div>

        <div className="space-y-20">
          
          {/* Building Pillar */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary p-4 rounded-xl animate-pulse-glow interactive-hover">
                  <Building2 className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold flex items-center gap-2">
                    Building
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="h-6 w-6 text-primary cursor-help interactive-hover" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Comprehensive healthcare infrastructure development</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </h3>
                  <p className="text-muted-foreground">Designing the Future of Healthcare – One Facility at a Time</p>
                </div>
              </div>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                At Value Med, Building goes beyond construction—it means creating future-ready healthcare ecosystems. We collaborate with promoters, clinicians, and investors to design and construct facilities that are efficient, compliant, scalable, and patient-friendly.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {[
                  { icon: <Wrench className="h-5 w-5" />, text: "Hospital Master Planning & Concept Design", tooltip: "Strategic planning and conceptual design for optimal healthcare facility layouts" },
                  { icon: <Shield className="h-5 w-5" />, text: "Architectural Design & Engineering", tooltip: "Complete architectural and engineering solutions for healthcare facilities" },
                  { icon: <Lightbulb className="h-5 w-5" />, text: "MEP & Biomedical Engineering Integration", tooltip: "Mechanical, Electrical, Plumbing and biomedical equipment integration" },
                  { icon: <Globe className="h-5 w-5" />, text: "Digital Health Infrastructure", tooltip: "Modern digital infrastructure for healthcare technology integration" }
                ].map((item, index) => (
                  <TooltipProvider key={index}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg interactive-hover medical-card cursor-pointer group">
                          <div className="text-primary group-hover:scale-110 transition-transform">{item.icon}</div>
                          <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">{item.text}</span>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="text-sm">{item.tooltip}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                ))}
              </div>

              <Button variant="outline" className="group interactive-hover animate-bounce-gentle">
                <Zap className="mr-2 h-4 w-4" />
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
              <Card className="p-8 bg-white shadow-medical border border-gray-200">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-medical-green/10 p-4 rounded-xl">
                      <Heart className="h-8 w-8 text-medical-green" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">Patient-Centric Design</h3>
                      <p className="text-muted-foreground">Healing-focused environments</p>
                    </div>
                  </div>
                  
                  <div className="grid gap-4">
                    {[
                      { text: "Global Safety & Quality Standards", tooltip: "International healthcare quality and safety standards implementation" },
                      { text: "Humanized Care Systems", tooltip: "Patient-centered care approaches and systems" }, 
                      { text: "Staff Wellbeing Programs", tooltip: "Comprehensive healthcare staff wellness initiatives" },
                      { text: "Community Health Integration", tooltip: "Community-focused healthcare service integration" },
                      { text: "Inclusive & Accessible Design", tooltip: "Universal design principles for healthcare accessibility" }
                    ].map((item, index) => (
                      <TooltipProvider key={index}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg interactive-hover cursor-pointer group">
                              <Heart className="h-4 w-4 text-medical-green group-hover:scale-110 transition-transform" />
                              <span className="text-sm text-foreground group-hover:text-medical-green transition-colors font-medium">{item.text}</span>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="text-sm">{item.tooltip}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
            
            <div className="order-1 lg:order-2 animate-slide-in-right">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-medical-green p-4 rounded-xl animate-pulse-glow interactive-hover">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold flex items-center gap-2">
                    🤝 Caring
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="h-6 w-6 text-medical-green cursor-help interactive-hover" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Compassionate healthcare approach</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </h3>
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
            <div className="animate-slide-in-left">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-medical-teal p-4 rounded-xl animate-pulse-glow interactive-hover">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold flex items-center gap-2">
                    Education & Training
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="h-6 w-6 text-medical-teal cursor-help interactive-hover" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Professional development and medical education programs</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </h3>
                  <p className="text-muted-foreground">Empowering Healthcare Professionals with Knowledge, Skills, and Confidence</p>
                </div>
              </div>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We provide world-class education and upskilling pathways for healthcare professionals at all levels—equipping them with the competencies to thrive in modern, evidence-based clinical environments.
              </p>

              <div className="bg-white p-6 rounded-xl mb-8 shadow-medical border border-gray-200">
                <h4 className="font-bold text-lg mb-4 flex items-center gap-2 text-foreground">
                  <Award className="h-5 w-5 text-medical-orange" />
                  Postgraduate Medical Pathways (Beyond NEET-PG)
                </h4>
                
                <div className="grid md:grid-cols-2 gap-2 text-sm">
                  {[
                    { course: "MRCP (UK) – Membership of the Royal College of Physicians", tooltip: "Advanced physician training program from UK" },
                    { course: "MRCS (UK) – Membership of the Royal College of Surgeons", tooltip: "Surgical specialty training from UK" }, 
                    { course: "MRCOG – Obstetrics and Gynaecology", tooltip: "Specialized training in women's health" },
                    { course: "MRCPCh – Paediatrics", tooltip: "Advanced pediatric medicine training" },
                    { course: "MRCEM – Emergency Medicine", tooltip: "Emergency medicine specialization" },
                    { course: "MRCPsych – Psychiatry", tooltip: "Mental health and psychiatry training" },
                    { course: "FRCR – Clinical Radiology", tooltip: "Medical imaging and radiology specialization" },
                    { course: "FRCR – Clinical Oncology", tooltip: "Cancer treatment and oncology training" }
                  ].map((item, index) => (
                    <TooltipProvider key={index}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="p-3 bg-gray-50 rounded border-l-4 border-l-medical-orange interactive-hover cursor-pointer group hover:bg-gray-100 transition-colors">
                            <span className="text-foreground group-hover:text-medical-orange transition-colors font-medium">{item.course}</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="text-sm">{item.tooltip}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
                </div>
              </div>

              <Button variant="outline" className="group interactive-hover animate-bounce-gentle">
                <GraduationCap className="mr-2 h-4 w-4" />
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