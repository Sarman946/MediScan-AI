import { Heart, Wind, Activity, Droplet, Zap, Shield } from "lucide-react";

const DiagnosticFocus = () => {
  const specialties = [
    {
      icon: Heart,
      title: "Cardiovascular",
      description: "Heart conditions, arrhythmias, coronary artery disease",
      color: "text-red-500",
      bgColor: "bg-red-50",
      borderColor: "border-red-200"
    },
    {
      icon: Wind,
      title: "Pulmonary", 
      description: "Lung diseases, respiratory disorders, pneumonia",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: Activity,
      title: "Neurological",
      description: "Brain function, neurological patterns, cognitive health",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      icon: Droplet,
      title: "Hematology",
      description: "Blood disorders, anemia, clotting conditions",
      color: "text-primary",
      bgColor: "bg-primary/5",
      borderColor: "border-primary/20"
    },
    {
      icon: Zap,
      title: "Endocrine",
      description: "Diabetes, thyroid disorders, hormonal imbalances",
      color: "text-accent",
      bgColor: "bg-accent/5",
      borderColor: "border-accent/20"
    },
    {
      icon: Shield,
      title: "Immune System",
      description: "Autoimmune conditions, inflammatory markers",
      color: "text-tech-blue",
      bgColor: "bg-tech-blue/5",
      borderColor: "border-tech-blue/20"
    }
  ];

  return (
    <section className="py-20 bg-clinical-gray/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Diagnostic Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our AI specializes in multiple medical domains, providing comprehensive 
            analysis across interconnected health systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties.map((specialty, index) => {
            const IconComponent = specialty.icon;
            return (
              <div 
                key={index}
                className={`card-medical p-6 rounded-xl border ${specialty.borderColor} hover:scale-105 transition-transform duration-300 group`}
              >
                <div className={`w-14 h-14 ${specialty.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`w-7 h-7 ${specialty.color}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {specialty.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {specialty.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-medical text-white p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Integrated Multi-System Analysis
            </h3>
            <p className="text-lg opacity-90">
              Our AI doesn't just analyze individual systems - it identifies patterns 
              and correlations across multiple medical domains to provide holistic 
              diagnostic insights that consider the interconnected nature of human health.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiagnosticFocus;