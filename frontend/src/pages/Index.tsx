import Hero from "@/components/Hero";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      
      {/* Call-to-Action Section */}
      <section className="py-16 bg-gradient-to-b from-background to-clinical-gray/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Choose how you'd like to interact with MediScan AI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="btn-medical-primary text-base px-6 py-3"
              onClick={() => window.location.href = '/upload'}
            >
              Upload Medical Data
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-base px-6 py-3 border-primary text-primary hover:bg-primary hover:text-white"
              onClick={() => window.location.href = '/medical-booklet'}
            >
              View Diagnosis History
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
