import { Brain, Shield, Zap, Database, Cloud, Code } from "lucide-react";

const TechnologyStack = () => {
  const technologies = [
    {
      icon: Brain,
      title: "Advanced Deep Learning",
      description: "State-of-the-art neural networks trained on millions of medical cases",
      features: ["Transformer Architecture", "Computer Vision", "Natural Language Processing"]
    },
    {
      icon: Shield,
      title: "Secure Data Handling", 
      description: "HIPAA-compliant infrastructure with end-to-end encryption",
      features: ["256-bit Encryption", "Zero-Knowledge Architecture", "Audit Logging"]
    },
    {
      icon: Zap,
      title: "Real-time Processing",
      description: "Lightning-fast analysis powered by optimized GPU clusters",
      features: ["Sub-minute Results", "Scalable Infrastructure", "Edge Computing"]
    },
    {
      icon: Database,
      title: "Medical Knowledge Base",
      description: "Continuously updated with latest medical research and guidelines",
      features: ["Evidence-based Medicine", "Clinical Guidelines", "Research Integration"]
    },
    {
      icon: Cloud,
      title: "Cloud-Native Platform",
      description: "Highly available and scalable cloud infrastructure",
      features: ["99.9% Uptime", "Auto-scaling", "Global Distribution"]
    },
    {
      icon: Code,
      title: "Python & FastAPI",
      description: "Built with modern, reliable technologies for medical applications",
      features: ["RESTful APIs", "Async Processing", "Microservices"]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Technology Stack
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Powered by cutting-edge AI technology and enterprise-grade infrastructure 
            designed specifically for healthcare applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => {
            const IconComponent = tech.icon;
            return (
              <div 
                key={index}
                className="card-tech p-6 rounded-xl group hover:scale-105 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-medical rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {tech.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 text-sm">
                  {tech.description}
                </p>

                <div className="space-y-2">
                  {tech.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span className="text-sm text-foreground/80">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid md:grid-cols-4 gap-6 text-center">
          <div className="p-6">
            <div className="text-3xl font-bold text-primary mb-2">HIPAA</div>
            <div className="text-sm text-muted-foreground">Compliant</div>
          </div>
          <div className="p-6">
            <div className="text-3xl font-bold text-accent mb-2">SOC 2</div>
            <div className="text-sm text-muted-foreground">Certified</div>
          </div>
          <div className="p-6">
            <div className="text-3xl font-bold text-tech-blue mb-2">FDA</div>
            <div className="text-sm text-muted-foreground">Reviewed</div>
          </div>
          <div className="p-6">
            <div className="text-3xl font-bold text-primary mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyStack;