// API service for connecting to FastAPI backend
const API_BASE_URL = 'http://localhost:8000';

export interface FileUploadResponse {
  message: string;
  status: string;
}

export interface UploadStatus {
  xray_uploaded: boolean;
  ecg_uploaded: boolean;
  blood_report_uploaded: boolean;
  symptoms_added: boolean;
  ready_for_diagnosis: boolean;
}

export interface DiagnosisSection {
  Primary_Diagnosis: string;
  Clinical_Reasoning: string;
  Differential_Diagnoses: string;
}

export interface TreatmentSection {
  Details: string[];
}

export interface TestSection {
  Details: string[];
}

export interface AdviceSection {
  Details: string[];
}

export interface StructuredDiagnosisOutput {
  DISEASE_DIAGNOSIS: DiagnosisSection;
  PRESCRIPTION: TreatmentSection;
  SUGGESTED_TESTS: TestSection;
  ADVICE: AdviceSection;
}

export interface FinalDiagnosisResponse {
  structured_output: StructuredDiagnosisOutput;
  status: string;
}

export interface DiagnosisHistory {
  id: string;
  timestamp: string;
  symptoms: string;
  ecg_result: string;
  xray_result: string;
  blood_result: string;
  diagnosis_json: string;
}

// Upload X-ray image
export const uploadXray = async (file: File): Promise<FileUploadResponse> => {
  const formData = new FormData();
  formData.append('xray_image', file);

  const response = await fetch(`${API_BASE_URL}/upload-xray`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Upload ECG image
export const uploadEcg = async (file: File): Promise<FileUploadResponse> => {
  const formData = new FormData();
  formData.append('ecg_image', file);

  const response = await fetch(`${API_BASE_URL}/upload-ecg`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Upload blood report PDF
export const uploadBloodReport = async (file: File): Promise<FileUploadResponse> => {
  const formData = new FormData();
  formData.append('blood_report', file);

  const response = await fetch(`${API_BASE_URL}/upload-blood-report`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Add symptoms
export const addSymptoms = async (symptoms: string): Promise<FileUploadResponse> => {
  const response = await fetch(`${API_BASE_URL}/add-symptoms`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ symptoms }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Get diagnosis
export const getDiagnosis = async (): Promise<FinalDiagnosisResponse> => {
  const response = await fetch(`${API_BASE_URL}/get-diagnosis`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Get upload status
export const getUploadStatus = async (): Promise<UploadStatus> => {
  const response = await fetch(`${API_BASE_URL}/status`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Clear all data
export const clearData = async (): Promise<FileUploadResponse> => {
  const response = await fetch(`${API_BASE_URL}/clear-data`, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Get diagnosis history
export const getDiagnosisHistory = async (): Promise<DiagnosisHistory[]> => {
  const response = await fetch(`${API_BASE_URL}/get-history`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};