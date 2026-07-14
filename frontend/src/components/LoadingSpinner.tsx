import { Loader, Heart, Activity } from "lucide-react";

interface LoadingSpinnerProps {
  message?: string;
  type?: 'default' | 'medical' | 'diagnosis';
}

const LoadingSpinner = ({ message = "Loading...", type = 'default' }: LoadingSpinnerProps) => {
  if (type === 'medical') {
    return (
      <div className="flex flex-col items-center justify-center p-8 space-y-4">
        <div className="relative">
          <div className="flex items-center space-x-2">
            <Heart className="w-8 h-8 text-medical-primary animate-pulse" />
            <Activity className="w-8 h-8 text-medical-secondary animate-bounce" />
            <Heart className="w-8 h-8 text-medical-primary animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
          <div className="absolute inset-0 bg-medical-glow/20 rounded-full animate-ping"></div>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-medical-primary mb-2">Medical Analysis in Progress</p>
          <p className="text-muted-foreground">{message}</p>
        </div>
      </div>
    );
  }

  if (type === 'diagnosis') {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-6">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-medical-primary/20 border-t-medical-primary rounded-full animate-spin"></div>
          <div className="absolute inset-2 w-12 h-12 border-4 border-medical-secondary/20 border-b-medical-secondary rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Activity className="w-6 h-6 text-medical-glow animate-pulse" />
          </div>
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-xl font-bold text-medical-primary">AI Diagnosis in Progress</h3>
          <p className="text-medical-secondary">Analyzing medical data with advanced AI algorithms...</p>
          <div className="flex items-center justify-center space-x-1 mt-4">
            <div className="w-2 h-2 bg-medical-primary rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-medical-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-medical-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">{message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-4">
      <Loader className="w-6 h-6 mr-3 animate-spin text-primary" />
      <span className="text-muted-foreground">{message}</span>
    </div>
  );
};

export default LoadingSpinner;