import UploadSection from "@/components/UploadSection";
import Header from "@/components/Header";

const Upload = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Upload Medical Data
          </h1>
          <p className="text-xl text-muted-foreground">
            Upload your medical files and get AI-powered diagnostic insights
          </p>
        </div>
        <UploadSection />
      </div>
    </div>
  );
};

export default Upload;