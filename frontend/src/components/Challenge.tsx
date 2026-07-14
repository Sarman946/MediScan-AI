import { AlertTriangle, Clock, FileSearch } from "lucide-react";

const Challenge = () => {
  return (
    <section className="py-20 bg-clinical-gray/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            The Diagnostic Challenge
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Modern healthcare generates vast amounts of data, but analyzing it comprehensively 
            requires time and expertise that isn't always available when patients need it most.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Complexity */}
          <div className="card-medical p-8 text-center rounded-2xl">
            <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-8 h-8 text-destructive" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Complex Data Silos
            </h3>
            <p className="text-muted-foreground">
              Medical information scattered across images, reports, and patient histories 
              makes comprehensive analysis time-consuming and error-prone.
            </p>
          </div>

          {/* Time Pressure */}
          <div className="card-medical p-8 text-center rounded-2xl">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Time Constraints
            </h3>
            <p className="text-muted-foreground">
              Healthcare professionals need rapid insights to make informed decisions, 
              but manual analysis of complex medical data takes valuable time.
            </p>
          </div>

          {/* Integration */}
          <div className="card-medical p-8 text-center rounded-2xl">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileSearch className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Missing Context
            </h3>
            <p className="text-muted-foreground">
              Individual test results lack the broader context of patient history 
              and related medical data needed for accurate diagnosis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Challenge;