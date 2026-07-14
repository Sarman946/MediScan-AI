import { FileImage, FileText, MessageSquare, ArrowRight } from "lucide-react";
import dataFlowImage from "@/assets/data-flow.jpg";

const HowItWorks = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            How MediScan AI Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Our advanced AI platform integrates multiple data sources to provide 
            comprehensive diagnostic insights in minutes, not hours.
          </p>
          <img 
            src={dataFlowImage} 
            alt="AI Data Processing Flow" 
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-[var(--shadow-medical)]"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Image Analysis */}
          <div className="card-tech p-8 rounded-2xl group">
            <div className="w-16 h-16 bg-gradient-medical rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <FileImage className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Image Analysis
            </h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="font-semibold">X-ray Interpretation</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="font-semibold">ECG Pattern Recognition</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-tech-blue rounded-full"></div>
                <span className="font-semibold">Medical Scan Analysis</span>
              </div>
            </div>
            <p className="text-muted-foreground">
              Advanced computer vision algorithms analyze medical images with 
              precision matching specialist radiologists.
            </p>
          </div>

          {/* Document Parsing */}
          <div className="card-tech p-8 rounded-2xl group">
            <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Document Processing
            </h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="font-semibold">Lab Report Extraction</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="font-semibold">Medical History Parsing</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-tech-blue rounded-full"></div>
                <span className="font-semibold">Metadata Integration</span>
              </div>
            </div>
            <p className="text-muted-foreground">
              Natural language processing extracts key medical information 
              from PDFs, reports, and clinical documents.
            </p>
          </div>

          {/* Contextual Analysis */}
          <div className="card-tech p-8 rounded-2xl group">
            <div className="w-16 h-16 bg-gradient-to-br from-accent to-medical-green-light rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Contextual Integration
            </h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="font-semibold">Symptom Correlation</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="font-semibold">Medical History Analysis</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-tech-blue rounded-full"></div>
                <span className="font-semibold">Risk Factor Assessment</span>
              </div>
            </div>
            <p className="text-muted-foreground">
              AI synthesizes all data points with patient context to provide 
              comprehensive diagnostic recommendations.
            </p>
          </div>
        </div>

        {/* Process Flow */}
        <div className="mt-16 flex items-center justify-center">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <div className="bg-primary/10 px-6 py-3 rounded-full border border-primary/20">
              <span className="text-primary font-semibold">Upload Data</span>
            </div>
            <ArrowRight className="text-muted-foreground w-6 h-6" />
            <div className="bg-accent/10 px-6 py-3 rounded-full border border-accent/20">
              <span className="text-accent font-semibold">AI Analysis</span>
            </div>
            <ArrowRight className="text-muted-foreground w-6 h-6" />
            <div className="bg-tech-blue/10 px-6 py-3 rounded-full border border-tech-blue/20">
              <span className="text-tech-blue font-semibold">Diagnostic Insights</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;