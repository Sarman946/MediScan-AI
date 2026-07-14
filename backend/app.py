from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, ValidationError
import os
import tempfile
from typing import Optional, Dict, Any, List, Union

from llm_diagnosis import med_diagnosis 


# --- 1. Pydantic Models for FastAPI (Must Match llm_diagnosis.py) ---

class DiagnosisSection(BaseModel):
    Primary_Diagnosis: str
    Clinical_Reasoning: str
    Differential_Diagnoses: str

class TreatmentSection(BaseModel):
    Details: List[str]

class TestSection(BaseModel):
    Details: List[str]

class AdviceSection(BaseModel):
    Details: List[str]

class StructuredDiagnosisOutput(BaseModel):
    """The final, complete structured JSON output."""
    DISEASE_DIAGNOSIS: DiagnosisSection
    PRESCRIPTION: TreatmentSection
    SUGGESTED_TESTS: TestSection
    ADVICE: AdviceSection

# --- 2. Pydantic Models for API Responses ---

class FileUploadResponse(BaseModel):
    message: str
    status: str

class SymptomsRequest(BaseModel):
    symptoms: str

class FinalDiagnosisResponse(BaseModel):
    # This structure is what the frontend receives
    structured_output: StructuredDiagnosisOutput
    status: str

# --- 3. FastAPI Setup ---

app = FastAPI(title="Medical Diagnosis API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for uploaded files
uploaded_files: Dict[str, str] = {
    "xray_path": None, "ecg_path": None, "blood_report_path": None, "symptoms": None
}

# --- 4. Helper Function ---

async def save_uploaded_file(file: UploadFile, file_type: str) -> str:
    temp_dir = tempfile.gettempdir()
    sanitized_filename = os.path.basename(file.filename)
    file_path = os.path.join(temp_dir, f"{file_type}_{sanitized_filename}")
    
    with open(file_path, "wb") as buffer:
        content = await file.read()
        buffer.write(content)
    
    return file_path

# --- 5. Endpoints ---

@app.get("/")
async def root():
    return {"message": "Medical Diagnosis API is running"}

# --- File Upload Endpoints (Abbreviated for brevity, assuming implementation is correct) ---
@app.post("/upload-xray", response_model=FileUploadResponse)
async def upload_xray(xray_image: UploadFile = File(...)):
    # ... (Your original implementation) ...
    try:
        if not xray_image.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="File must be an image")
        file_path = await save_uploaded_file(xray_image, "xray")
        uploaded_files["xray_path"] = file_path
        return FileUploadResponse(message="X-ray image uploaded successfully", status="success")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error uploading X-ray: {str(e)}")

@app.post("/upload-ecg", response_model=FileUploadResponse)
async def upload_ecg(ecg_image: UploadFile = File(...)):
    # ... (Your original implementation) ...
    try:
        if not ecg_image.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="File must be an image")
        file_path = await save_uploaded_file(ecg_image, "ecg")
        uploaded_files["ecg_path"] = file_path
        return FileUploadResponse(message="ECG image uploaded successfully", status="success")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error uploading ECG: {str(e)}")

@app.post("/upload-blood-report", response_model=FileUploadResponse)
async def upload_blood_report(blood_report: UploadFile = File(...)):
    # ... (Your original implementation) ...
    try:
        if not blood_report.content_type == 'application/pdf':
            raise HTTPException(status_code=400, detail="File must be a PDF")
        file_path = await save_uploaded_file(blood_report, "blood_report")
        uploaded_files["blood_report_path"] = file_path
        return FileUploadResponse(message="Blood report uploaded successfully", status="success")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error uploading blood report: {str(e)}")
@app.get("/get-history")
async def get_history():
    """Return all diagnosis history from CSV"""
    import csv
    csv_path = "dataset/history.csv"
    if not os.path.exists(csv_path):
        return []
    history = []
    with open(csv_path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            history.append(row)
    
    return history

@app.post("/add-symptoms", response_model=FileUploadResponse)
async def add_symptoms(symptoms_data: SymptomsRequest):
    # ... (Your original implementation) ...
    try:
        uploaded_files["symptoms"] = symptoms_data.symptoms
        return FileUploadResponse(message="Symptoms added successfully", status="success")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error adding symptoms: {str(e)}")

# --- /get-diagnosis Endpoint (Consumes Structured LLM Output) ---
@app.post("/get-diagnosis", response_model=FinalDiagnosisResponse)
async def get_diagnosis():
    """Generate medical diagnosis and return structured JSON."""
    
    try:
        if not all([
            uploaded_files["xray_path"], uploaded_files["ecg_path"], 
            uploaded_files["blood_report_path"], uploaded_files["symptoms"]
        ]):
            raise HTTPException(
                status_code=400,
                detail="Missing required data. Please upload all files and add symptoms first."
            )
        
        # Call the medical diagnosis function
        # This returns a dict: {'structured_output': {...}, 'status': 'success'}
        result = med_diagnosis(
            xray_path=uploaded_files["xray_path"],
            ecg_path=uploaded_files["ecg_path"],
            blood_pdf_path=uploaded_files["blood_report_path"],
            patient_symptom=uploaded_files["symptoms"]
        )
        
        if result["status"] == "success":
            llm_output_data = result.get("structured_output")
            
            if not llm_output_data:
                 raise HTTPException(status_code=500, detail="LLM failed to return structured diagnosis data.")
            
            # The data is already a validated dict, it is mapped to FinalDiagnosisResponse
            return FinalDiagnosisResponse(
                structured_output=llm_output_data,
                status="success"
            )
        else:
            raise HTTPException(status_code=500, detail=result.get("error", "Diagnosis failed"))
    
    except ValidationError as ve:
        # Catches Pydantic validation errors during the *return* of the API endpoint
        raise HTTPException(status_code=500, detail=f"LLM output validation failed: {ve.errors()}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating diagnosis: {str(e)}")

# --- Remaining Endpoints (Abbreviated) ---
@app.get("/status")
async def get_upload_status():
    # ... (Your original implementation) ...
    return {
        "xray_uploaded": uploaded_files["xray_path"] is not None,
        "ecg_uploaded": uploaded_files["ecg_path"] is not None,
        "blood_report_uploaded": uploaded_files["blood_report_path"] is not None,
        "symptoms_added": uploaded_files["symptoms"] is not None,
        "ready_for_diagnosis": all([uploaded_files["xray_path"], uploaded_files["ecg_path"], uploaded_files["blood_report_path"], uploaded_files["symptoms"]])
    }

@app.post("/clear-data")
async def clear_data():
    # ... (Your original implementation) ...
    global uploaded_files
    for file_path in [uploaded_files["xray_path"], uploaded_files["ecg_path"], uploaded_files["blood_report_path"]]:
        if file_path and os.path.exists(file_path):
            os.remove(file_path)
    uploaded_files = {"xray_path": None, "ecg_path": None, "blood_report_path": None, "symptoms": None}
    return {"message": "All data cleared successfully", "status": "success"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)