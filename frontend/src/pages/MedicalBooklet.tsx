import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, RefreshCw, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getDiagnosisHistory, DiagnosisHistory } from "@/services/api";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/LoadingSpinner";
import Header from "@/components/Header";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const MedicalBooklet = () => {
  const [history, setHistory] = useState<DiagnosisHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecord, setSelectedRecord] = useState<DiagnosisHistory | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const data = await getDiagnosisHistory();
      setHistory(data);
    } catch (error) {
      console.error('Failed to fetch history:', error);
      toast({
        title: "Error",
        description: "Failed to load diagnosis history. Make sure the backend is running.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const parseDiagnosis = (diagnosisJson: string) => {
    try {
      return JSON.parse(diagnosisJson);
    } catch {
      return null;
    }
  };

  const handleRowClick = (record: DiagnosisHistory) => {
    setSelectedRecord(record);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-clinical-gray/20">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Diagnosis History
            </h1>
            <p className="text-xl text-muted-foreground">
              View all saved diagnostic records from your medical analyses
            </p>
          </div>

          <div className="flex justify-end mb-4">
            <Button
              onClick={fetchHistory}
              variant="outline"
              className="flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <LoadingSpinner message="Loading diagnosis history..." />
            </div>
          ) : history.length === 0 ? (
            <Card className="card-medical">
              <CardContent className="py-12 text-center">
                <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No History Found</h3>
                <p className="text-muted-foreground">
                  Start by uploading medical data and getting a diagnosis to see your history here.
                </p>
                <Button
                  className="mt-6 btn-medical-primary"
                  onClick={() => window.location.href = '/upload'}
                >
                  Upload Medical Data
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="card-medical">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>ID</TableHead>
                      <TableHead>Symptoms</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {history.map((record) => (
                      <TableRow 
                        key={record.id}
                        className="cursor-pointer hover:bg-muted/50 transition-colors"
                        onClick={() => handleRowClick(record)}
                      >
                        <TableCell className="font-medium">
                          {formatDate(record.timestamp)}
                        </TableCell>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {record.id.slice(0, 8)}
                        </TableCell>
                        <TableCell className="max-w-md truncate">
                          {record.symptoms}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Detailed Diagnosis Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-primary" />
              Diagnosis Details
            </DialogTitle>
            <DialogDescription>
              {selectedRecord && formatDate(selectedRecord.timestamp)} • ID: {selectedRecord?.id.slice(0, 8)}
            </DialogDescription>
          </DialogHeader>

          {selectedRecord && (() => {
            const diagnosis = parseDiagnosis(selectedRecord.diagnosis_json);
            const bloodResult = typeof selectedRecord.blood_result === 'string' 
              ? JSON.parse(selectedRecord.blood_result) 
              : selectedRecord.blood_result;

            return (
              <div className="space-y-6 mt-4">
                {/* Patient Symptoms */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Patient Symptoms</h3>
                  <p className="text-muted-foreground">{selectedRecord.symptoms}</p>
                </div>

                {/* Test Results Grid */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">ECG Result</h4>
                    <p className="text-sm text-muted-foreground">{selectedRecord.ecg_result}</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">X-Ray Result</h4>
                    <p className="text-sm text-muted-foreground">{selectedRecord.xray_result}</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Blood Test</h4>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                      {typeof bloodResult === 'string' 
                        ? bloodResult 
                        : JSON.stringify(bloodResult, null, 2)}
                    </p>
                  </div>
                </div>

                {/* Diagnosis Details */}
                {diagnosis && (
                  <div className="space-y-4">
                    <div className="border-t border-border pt-4">
                      <h3 className="text-lg font-semibold text-foreground mb-3">
                        Disease Diagnosis
                      </h3>
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium text-primary mb-1">Primary Diagnosis</h4>
                          <p className="text-muted-foreground">
                            {diagnosis.DISEASE_DIAGNOSIS?.Primary_Diagnosis}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium text-primary mb-1">Clinical Reasoning</h4>
                          <p className="text-muted-foreground">
                            {diagnosis.DISEASE_DIAGNOSIS?.Clinical_Reasoning}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium text-primary mb-1">Differential Diagnoses</h4>
                          <p className="text-muted-foreground">
                            {diagnosis.DISEASE_DIAGNOSIS?.Differential_Diagnoses}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <h3 className="text-lg font-semibold text-foreground mb-3">
                        Prescription
                      </h3>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        {diagnosis.PRESCRIPTION?.Details?.map((item: string, idx: number) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-border pt-4">
                      <h3 className="text-lg font-semibold text-foreground mb-3">
                        Suggested Tests
                      </h3>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        {diagnosis.SUGGESTED_TESTS?.Details?.map((item: string, idx: number) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-border pt-4">
                      <h3 className="text-lg font-semibold text-foreground mb-3">
                        Medical Advice
                      </h3>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        {diagnosis.ADVICE?.Details?.map((item: string, idx: number) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Privacy Notice:</strong> Your medical data is encrypted and stored securely. 
                    This historical information helps track your medical journey while maintaining strict confidentiality.
                  </p>
                </div>
              </div>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MedicalBooklet;
