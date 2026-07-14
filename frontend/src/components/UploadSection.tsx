import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, FileImage, FileText, MessageSquare, CheckCircle, AlertCircle, Trash2, Heart, Activity, Brain, Loader } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import LoadingSpinner from "./LoadingSpinner";
import { 
  uploadXray, 
  uploadEcg, 
  uploadBloodReport, 
  addSymptoms, 
  getDiagnosis, 
  getUploadStatus,
  clearData,
  type FinalDiagnosisResponse,
  type UploadStatus
} from "@/services/api";
import hospitalBg from "@/assets/hospital-bg.jpg";
import medicalRoomBg from "@/assets/medical-room-bg.jpg";

interface FileState {
  file: File | null;
  uploaded: boolean;
  uploading: boolean;
  error: string | null;
}

const UploadSection = () => {
  const [xrayFile, setXrayFile] = useState<FileState>({ file: null, uploaded: false, uploading: false, error: null });
  const [ecgFile, setEcgFile] = useState<FileState>({ file: null, uploaded: false, uploading: false, error: null });
  const [bloodReportFile, setBloodReportFile] = useState<FileState>({ file: null, uploaded: false, uploading: false, error: null });
  const [symptoms, setSymptoms] = useState("");
  const [symptomsUploaded, setSymptomsUploaded] = useState(false);
  const [symptomsUploading, setSymptomsUploading] = useState(false);
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [result, setResult] = useState<FinalDiagnosisResponse | null>(null);
  const [uploadStatus, setUploadStatus] = useState<UploadStatus | null>(null);
  const xrayInputRef = useRef<HTMLInputElement>(null);
  const ecgInputRef = useRef<HTMLInputElement>(null);
  const bloodReportInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Fetch status on component mount
  useEffect(() => {
    fetchUploadStatus();
  }, []);

  const fetchUploadStatus = async () => {
    try {
      const status = await getUploadStatus();
      setUploadStatus(status);
    } catch (error) {
      console.error('Error fetching upload status:', error);
    }
  };

  const handleFileSelect = (type: 'xray' | 'ecg' | 'bloodreport') => async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    // Reset input
    event.target.value = '';

    try {
      switch (type) {
        case 'xray':
          if (!selectedFile.type.startsWith('image/')) {
            toast({
              title: "Invalid File Type",
              description: "Please select an image file for X-ray.",
              variant: "destructive",
            });
            return;
          }
          setXrayFile({ file: selectedFile, uploaded: false, uploading: true, error: null });
          await uploadXray(selectedFile);
          setXrayFile({ file: selectedFile, uploaded: true, uploading: false, error: null });
          toast({
            title: "Success",
            description: "X-ray image uploaded successfully!",
          });
          break;

        case 'ecg':
          if (!selectedFile.type.startsWith('image/')) {
            toast({
              title: "Invalid File Type",
              description: "Please select an image file for ECG.",
              variant: "destructive",
            });
            return;
          }
          setEcgFile({ file: selectedFile, uploaded: false, uploading: true, error: null });
          await uploadEcg(selectedFile);
          setEcgFile({ file: selectedFile, uploaded: true, uploading: false, error: null });
          toast({
            title: "Success",
            description: "ECG image uploaded successfully!",
          });
          break;

        case 'bloodreport':
          if (selectedFile.type !== 'application/pdf') {
            toast({
              title: "Invalid File Type",
              description: "Please select a PDF file for blood report.",
              variant: "destructive",
            });
            return;
          }
          setBloodReportFile({ file: selectedFile, uploaded: false, uploading: true, error: null });
          await uploadBloodReport(selectedFile);
          setBloodReportFile({ file: selectedFile, uploaded: true, uploading: false, error: null });
          toast({
            title: "Success",
            description: "Blood report uploaded successfully!",
          });
          break;
      }
      
      // Refresh status
      await fetchUploadStatus();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Upload failed';
      
      switch (type) {
        case 'xray':
          setXrayFile(prev => ({ ...prev, uploading: false, error: errorMessage }));
          break;
        case 'ecg':
          setEcgFile(prev => ({ ...prev, uploading: false, error: errorMessage }));
          break;
        case 'bloodreport':
          setBloodReportFile(prev => ({ ...prev, uploading: false, error: errorMessage }));
          break;
      }
      
      toast({
        title: "Upload Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleSymptomsSubmit = async () => {
    if (!symptoms.trim()) {
      toast({
        title: "Missing Symptoms",
        description: "Please enter your symptoms before submitting.",
        variant: "destructive",
      });
      return;
    }

    setSymptomsUploading(true);
    try {
      await addSymptoms(symptoms);
      setSymptomsUploaded(true);
      await fetchUploadStatus();
      toast({
        title: "Success",
        description: "Symptoms added successfully!",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to add symptoms';
      toast({
        title: "Failed to Add Symptoms",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setSymptomsUploading(false);
    }
  };

  const handleGetDiagnosis = async () => {
    if (!uploadStatus?.ready_for_diagnosis) {
      toast({
        title: "Missing Data",
        description: "Please upload all required files and add symptoms before getting diagnosis.",
        variant: "destructive",
      });
      return;
    }

    setIsDiagnosing(true);
    setResult(null);
    
    try {
      const diagnosis = await getDiagnosis();
      setResult(diagnosis);
      
      toast({
        title: "Diagnosis Complete",
        description: "AI analysis completed successfully!",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Diagnosis failed';
      toast({
        title: "Diagnosis Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsDiagnosing(false);
    }
  };

  const handleClearAll = async () => {
    try {
      await clearData();
      setXrayFile({ file: null, uploaded: false, uploading: false, error: null });
      setEcgFile({ file: null, uploaded: false, uploading: false, error: null });
      setBloodReportFile({ file: null, uploaded: false, uploading: false, error: null });
      setSymptoms("");
      setSymptomsUploaded(false);
      setResult(null);
      await fetchUploadStatus();
      
      toast({
        title: "Data Cleared",
        description: "All data has been cleared successfully.",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to clear data';
      toast({
        title: "Clear Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const removeFile = (type: 'xray' | 'ecg' | 'bloodreport') => {
    switch (type) {
      case 'xray':
        setXrayFile({ file: null, uploaded: false, uploading: false, error: null });
        break;
      case 'ecg':
        setEcgFile({ file: null, uploaded: false, uploading: false, error: null });
        break;
      case 'bloodreport':
        setBloodReportFile({ file: null, uploaded: false, uploading: false, error: null });
        break;
    }
  };

  return (
    <section 
      id="upload-section" 
      className="min-h-screen py-20 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 31, 63, 0.8), rgba(0, 31, 63, 0.9)), url(${hospitalBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Medical Data Upload Center
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Upload your X-ray images, ECG reports, blood test results, and provide symptoms for comprehensive AI-powered medical analysis.
          </p>
          
          {/* Status Overview */}
          {uploadStatus && (
            <div className="flex justify-center items-center space-x-6 mt-8 p-4 bg-white/10 backdrop-blur-sm rounded-lg max-w-2xl mx-auto">
              <div className={`flex items-center space-x-2 ${uploadStatus.xray_uploaded ? 'text-green-400' : 'text-white/60'}`}>
                <FileImage className="w-5 h-5" />
                <span className="text-sm font-medium">X-ray</span>
                {uploadStatus.xray_uploaded && <CheckCircle className="w-4 h-4" />}
              </div>
              <div className={`flex items-center space-x-2 ${uploadStatus.ecg_uploaded ? 'text-green-400' : 'text-white/60'}`}>
                <Activity className="w-5 h-5" />
                <span className="text-sm font-medium">ECG</span>
                {uploadStatus.ecg_uploaded && <CheckCircle className="w-4 h-4" />}
              </div>
              <div className={`flex items-center space-x-2 ${uploadStatus.blood_report_uploaded ? 'text-green-400' : 'text-white/60'}`}>
                <FileText className="w-5 h-5" />
                <span className="text-sm font-medium">Blood Report</span>
                {uploadStatus.blood_report_uploaded && <CheckCircle className="w-4 h-4" />}
              </div>
              <div className={`flex items-center space-x-2 ${uploadStatus.symptoms_added ? 'text-green-400' : 'text-white/60'}`}>
                <MessageSquare className="w-5 h-5" />
                <span className="text-sm font-medium">Symptoms</span>
                {uploadStatus.symptoms_added && <CheckCircle className="w-4 h-4" />}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-8">
          {/* Three Column Upload Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* X-ray Upload Section */}
            <Card className="bg-white/95 backdrop-blur-sm border-white/20 hover:bg-white/100 transition-all duration-300">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-3 text-medical-primary">
                  <FileImage className="w-8 h-8" />
                  X-ray Images
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Upload chest X-ray images for analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div 
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer
                      ${xrayFile.uploading ? 'border-medical-secondary bg-medical-secondary/5' : 
                        xrayFile.uploaded ? 'border-green-500 bg-green-50' : 
                        'border-gray-300 hover:border-medical-primary hover:bg-medical-primary/5'}`}
                    onClick={() => !xrayFile.uploading && xrayInputRef.current?.click()}
                  >
                    {xrayFile.uploading ? (
                      <LoadingSpinner type="medical" message="Uploading X-ray..." />
                    ) : xrayFile.uploaded ? (
                      <div className="space-y-3">
                        <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                        <p className="font-semibold text-green-700">X-ray Uploaded Successfully</p>
                        <p className="text-sm text-gray-600">{xrayFile.file?.name}</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <FileImage className="w-12 h-12 text-medical-primary mx-auto" />
                        <p className="font-medium text-medical-primary">Click to upload X-ray image</p>
                        <p className="text-sm text-muted-foreground">JPEG, PNG formats supported</p>
                      </div>
                    )}
                    <Input
                      ref={xrayInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect('xray')}
                      className="hidden"
                    />
                  </div>
                  
                  {xrayFile.error && (
                    <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                      {xrayFile.error}
                    </div>
                  )}
                  
                  {xrayFile.file && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeFile('xray')}
                      className="w-full"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remove File
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* ECG Upload Section */}
            <Card className="bg-white/95 backdrop-blur-sm border-white/20 hover:bg-white/100 transition-all duration-300">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-3 text-medical-secondary">
                  <Activity className="w-8 h-8" />
                  ECG Reports
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Upload ECG/EKG images for heart analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div 
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer
                      ${ecgFile.uploading ? 'border-medical-secondary bg-medical-secondary/5' : 
                        ecgFile.uploaded ? 'border-green-500 bg-green-50' : 
                        'border-gray-300 hover:border-medical-secondary hover:bg-medical-secondary/5'}`}
                    onClick={() => !ecgFile.uploading && ecgInputRef.current?.click()}
                  >
                    {ecgFile.uploading ? (
                      <LoadingSpinner type="medical" message="Uploading ECG..." />
                    ) : ecgFile.uploaded ? (
                      <div className="space-y-3">
                        <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                        <p className="font-semibold text-green-700">ECG Uploaded Successfully</p>
                        <p className="text-sm text-gray-600">{ecgFile.file?.name}</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <Activity className="w-12 h-12 text-medical-secondary mx-auto" />
                        <p className="font-medium text-medical-secondary">Click to upload ECG image</p>
                        <p className="text-sm text-muted-foreground">JPEG, PNG formats supported</p>
                      </div>
                    )}
                    <Input
                      ref={ecgInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect('ecg')}
                      className="hidden"
                    />
                  </div>
                  
                  {ecgFile.error && (
                    <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                      {ecgFile.error}
                    </div>
                  )}
                  
                  {ecgFile.file && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeFile('ecg')}
                      className="w-full"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remove File
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Blood Report Upload Section */}
            <Card className="bg-white/95 backdrop-blur-sm border-white/20 hover:bg-white/100 transition-all duration-300">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-3 text-medical-glow">
                  <FileText className="w-8 h-8" />
                  Blood Report
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Upload blood test PDF reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div 
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer
                      ${bloodReportFile.uploading ? 'border-medical-glow bg-medical-glow/5' : 
                        bloodReportFile.uploaded ? 'border-green-500 bg-green-50' : 
                        'border-gray-300 hover:border-medical-glow hover:bg-medical-glow/5'}`}
                    onClick={() => !bloodReportFile.uploading && bloodReportInputRef.current?.click()}
                  >
                    {bloodReportFile.uploading ? (
                      <LoadingSpinner type="medical" message="Uploading blood report..." />
                    ) : bloodReportFile.uploaded ? (
                      <div className="space-y-3">
                        <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                        <p className="font-semibold text-green-700">Blood Report Uploaded Successfully</p>
                        <p className="text-sm text-gray-600">{bloodReportFile.file?.name}</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <FileText className="w-12 h-12 text-medical-glow mx-auto" />
                        <p className="font-medium text-medical-glow">Click to upload blood report</p>
                        <p className="text-sm text-muted-foreground">PDF format only</p>
                      </div>
                    )}
                    <Input
                      ref={bloodReportInputRef}
                      type="file"
                      accept=".pdf"
                      onChange={handleFileSelect('bloodreport')}
                      className="hidden"
                    />
                  </div>
                  
                  {bloodReportFile.error && (
                    <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                      {bloodReportFile.error}
                    </div>
                  )}
                  
                  {bloodReportFile.file && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeFile('bloodreport')}
                      className="w-full"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remove File
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Symptoms Input Section */}
          <Card 
            className="bg-white/95 backdrop-blur-sm border-white/20"
            style={{
              backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.98)), url(${medicalRoomBg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-3 text-medical-primary">
                <MessageSquare className="w-8 h-8" />
                Symptoms & Medical History
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Provide detailed information about your current symptoms and medical background
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label htmlFor="symptoms" className="text-lg font-semibold text-medical-primary">
                  Current Symptoms & Concerns
                </Label>
                <Textarea
                  id="symptoms"
                  placeholder="Please describe your current symptoms in detail:&#10;• Pain levels and location&#10;• Duration and frequency&#10;• Any triggers or patterns&#10;• Associated symptoms&#10;• Impact on daily activities&#10;&#10;Example: 'Experiencing chest pain for 2 days, sharp stabbing sensation, worse when breathing deeply...'"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="min-h-[150px] text-base p-4 border-2 border-gray-200 focus:border-medical-primary"
                  disabled={symptomsUploading}
                />
                
                <div className="flex items-center space-x-4">
                  <Button
                    variant="outline"
                    type="button"
                    onClick={handleSymptomsSubmit}
                    disabled={symptomsUploading || symptomsUploaded || !symptoms.trim()}
                    
                  >
                    {symptomsUploading ? (
                      <>
                        <Loader className="w-4 h-4 mr-2 animate-spin" />
                        Adding Symptoms...
                      </>
                    ) : symptomsUploaded ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Symptoms Added
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Add Symptoms
                      </>
                    )}
                  </Button>
                  
                  {symptomsUploaded && (
                    <span className="text-green-600 font-medium">✓ Symptoms successfully uploaded</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button
              onClick={handleGetDiagnosis}
              disabled={!uploadStatus?.ready_for_diagnosis || isDiagnosing}
              className="bg-medical-primary hover:bg-medical-primary/90 text-white text-lg py-6 flex-1"
            >
              {isDiagnosing ? (
                <>
                  <Brain className="w-6 h-6 mr-3 animate-pulse" />
                  Generating AI Diagnosis...
                </>
              ) : (
                <>
                  <Brain className="w-6 h-6 mr-3" />
                  Get AI Diagnosis
                </>
              )}
            </Button>
            
            <Button
              variant="outline"
              onClick={handleClearAll}
              className="border-white text-black hover:bg-white/10 text-lg py-6 sm:w-auto w-full"
            >
              <Trash2 className="w-5 h-5 mr-2" />
              Clear All Data
            </Button>
          </div>
        </div>

        {/* Loading State for Diagnosis */}
        {isDiagnosing && (
          <Card className="bg-white/95 backdrop-blur-sm border-white/20 mt-8">
            <CardContent className="p-8">
              <LoadingSpinner 
                type="diagnosis" 
                message="This may take a few minutes as our AI analyzes your medical data..."
              />
            </CardContent>
          </Card>
        )}

        {/* Results Display */}
        {result && !isDiagnosing && (
          <Card className="bg-white/95 backdrop-blur-sm border-white/20 mt-8">
            <CardHeader className="text-center border-b">
              <CardTitle className="flex items-center justify-center gap-3 text-medical-primary text-2xl">
                <CheckCircle className="w-8 h-8" />
                AI Diagnostic Analysis Complete
              </CardTitle>
              <CardDescription className="text-lg">
                Comprehensive medical analysis based on your uploaded data
              </CardDescription>
            </CardHeader>
            
            <CardContent className="p-8 space-y-8">
              {/* Primary Diagnosis */}
              <div className="bg-medical-primary/5 p-6 rounded-lg border-l-4 border-medical-primary">
                <h3 className="text-xl font-bold text-medical-primary mb-3">Primary Diagnosis</h3>
                <p className="text-lg text-gray-800 mb-4">{result.structured_output.DISEASE_DIAGNOSIS.Primary_Diagnosis}</p>
                
                <h4 className="font-semibold text-medical-primary mb-2">Clinical Reasoning</h4>
                <p className="text-gray-700 mb-4">{result.structured_output.DISEASE_DIAGNOSIS.Clinical_Reasoning}</p>
                
                <h4 className="font-semibold text-medical-primary mb-2">Differential Diagnoses</h4>
                <p className="text-gray-700">{result.structured_output.DISEASE_DIAGNOSIS.Differential_Diagnoses}</p>
              </div>

              {/* Treatment Recommendations */}
              <div className="bg-medical-secondary/5 p-6 rounded-lg border-l-4 border-medical-secondary">
                <h3 className="text-xl font-bold text-medical-secondary mb-4">Treatment Recommendations</h3>
                <ul className="space-y-3">
                  {result.structured_output.PRESCRIPTION.Details.map((treatment, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Heart className="w-5 h-5 text-medical-secondary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{treatment}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Suggested Tests */}
              <div className="bg-medical-glow/5 p-6 rounded-lg border-l-4 border-medical-glow">
                <h3 className="text-xl font-bold text-medical-glow mb-4">Suggested Additional Tests</h3>
                <ul className="space-y-3">
                  {result.structured_output.SUGGESTED_TESTS.Details.map((test, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Activity className="w-5 h-5 text-medical-glow mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{test}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Medical Advice */}
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h3 className="text-xl font-bold text-green-700 mb-4">Medical Advice & Lifestyle Recommendations</h3>
                <ul className="space-y-3">
                  {result.structured_output.ADVICE.Details.map((advice, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{advice}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Disclaimer */}
              <div className="bg-amber-50 border border-amber-200 p-6 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-amber-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-amber-800 mb-2">Important Medical Disclaimer</h4>
                    <p className="text-amber-700 text-sm leading-relaxed">
                      This AI analysis is for informational purposes only and should not replace professional medical advice, diagnosis, or treatment. 
                      Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. 
                      Never disregard professional medical advice or delay in seeking it because of something you have read in this analysis.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  onClick={() => window.print()}
                  variant="outline"
                  className="flex-1"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Print Report
                </Button>
                <Button
                  onClick={handleClearAll}
                  variant="outline"
                  className="flex-1"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Start New Analysis
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
};

export default UploadSection;