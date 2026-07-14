import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, Brain, Stethoscope } from "lucide-react";
import heroImage from "@/assets/hero-medical-bg.jpg";

const Hero = () => {
  const scrollToUpload = () => {
    document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 md:py-32 flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Medical AI Technology" 
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background/60 to-tech-blue/10" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 icon-pulse hidden lg:block">
        <Activity className="w-6 h-6 text-primary" />
      </div>
      <div className="absolute top-20 right-16 icon-pulse hidden lg:block" style={{ animationDelay: '1s' }}>
        <Brain className="w-8 h-8 text-accent" />
      </div>
      <div className="absolute bottom-20 left-16 icon-pulse hidden lg:block" style={{ animationDelay: '2s' }}>
        <Stethoscope className="w-10 h-10 text-tech-blue" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent mb-4">
            MediScan AI
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 mb-3 font-medium">
            Integrative AI Diagnostics
          </p>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Advanced deep learning models analyze X-rays, ECGs, and blood work to provide 
            comprehensive diagnostic insights in real-time.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
          <Button 
            size="lg" 
            className="btn-medical-primary text-lg px-8 py-4 rounded-full"
            onClick={() => window.location.href = '/upload'}
          >
            Get Started
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-8 py-4 rounded-full border-primary/30 hover:bg-primary/5"
            onClick={() => window.location.href = '/medical-booklet'}
          >
            View History
          </Button>
        </div>

        {/* Data Flow Animation */}
        <div className="relative w-full max-w-3xl mx-auto h-1.5 bg-border/30 rounded-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-tech-blue data-flow rounded-full" />
        </div>
        <p className="text-xs md:text-sm text-muted-foreground mt-3">
          Real-time diagnostic processing powered by advanced AI
        </p>
      </div>
    </section>
  );
};

export default Hero;