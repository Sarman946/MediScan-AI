from transformers import AutoModel
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_huggingface import ChatHuggingFace,HuggingFaceEndpoint
from blood_report_input import extract_blood_data
from ecg_classification import ecg_classifier
from xray_classification import xray_classifier
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import PydanticOutputParser
from pydantic import BaseModel, Field
from typing import List
from history_utils import save_diagnosis, retrieve_similar

load_dotenv()
llm_model = ChatGroq(model="moonshotai/Kimi-K2-Instruct-0905")  

llm = HuggingFaceEndpoint(
    repo_id="m42-health/Llama3-Med42-70B",
    task="text generation"
)

model = ChatHuggingFace(llm=llm)

class DiagnosisSection(BaseModel):
    Primary_Diagnosis: str = Field(..., description="The main diagnosis and confidence score (e.g., Acute Pulmonary Embolism (confidence 95%)).")
    Clinical_Reasoning: str = Field(..., description="The detailed clinical reasoning, including imaging, ECG, and blood test findings.")
    Differential_Diagnoses: str = Field(..., description="A list of considered but less likely diagnoses.")

class TreatmentSection(BaseModel):
    Details: List[str] = Field(..., description="A list of detailed prescription points (e.g., 'Anticoagulation: Low molecular weight heparin...').")

class TestSection(BaseModel):
    Details: List[str] = Field(..., description="A list of suggested follow-up diagnostic tests (e.g., 'CT Pulmonary Angiography: To confirm the diagnosis...').")

class AdviceSection(BaseModel):
    Details: List[str] = Field(..., description="A list of lifestyle advice, precautions, follow-up schedules, and patient education.")

class StructuredDiagnosisOutput(BaseModel):
    """The final, complete structured JSON output for the four cards."""
    DISEASE_DIAGNOSIS: DiagnosisSection
    PRESCRIPTION: TreatmentSection
    SUGGESTED_TESTS: TestSection
    ADVICE: AdviceSection
    
parser = PydanticOutputParser(pydantic_object=StructuredDiagnosisOutput)

  
    
def med_diagnosis(xray_path, ecg_path, blood_pdf_path, patient_symptom):
    
    xray_result = xray_classifier(xray_path)
    ecg_result = ecg_classifier(ecg_path)
    blood_result = extract_blood_data(blood_pdf_path)
    patient_hist = retrieve_similar(patient_symptom, ecg_result, xray_result, blood_result) 
    
    
    template = PromptTemplate(
                input_variables=["patient_history", "patient_symptoms", "xray_results", "ecg_results", "blood_results"],
                template="""You are an experienced medical doctor. Based on the following medical data, provide a structured diagnosis with exactly 4 sections.
                
                PATIENT HISTORY:
                {patient_history}
                
                PATIENT SYMPTOMS:
                {patient_symptoms}

                MEDICAL TEST RESULTS:
                X-Ray Analysis: {xray_results}
                ECG Analysis: {ecg_results}
                Blood Test Results: {blood_results}

                Provide your medical analysis in the following exact format with clear section headers:

                DISEASE DIAGNOSIS:
                [Primary diagnosis with confidence level, differential diagnoses, and clinical reasoning]

                PRESCRIPTION:
                [Detailed medication recommendations with dosages, duration, and administration instructions]

                SUGGESTED TESTS:
                [Additional diagnostic tests, follow-up investigations, and monitoring requirements]

                ADVICE:
                [Lifestyle recommendations, precautions, follow-up schedule, and patient education]

                Ensure each section is comprehensive and medically appropriate. Base all recommendations on the provided test results and symptoms.

                MEDICAL ANALYSIS:"""
                )
    
    chain = template | model 
    
    raw_med_output = chain.invoke({'patient_history':'patient_hist','patient_symptoms':'patient_symptom', 'xray_results':'xray_result', 'ecg_results':'ecg_result', 'blood_results':'blood_result'}).content

    parsing_template = PromptTemplate(
    input_variables=["med_llm_op"],
    partial_variables={'format_instructions': parser.get_format_instructions()},
    template=""" 
    
    You are a parsing assistant. Your task is to extract and reformat the following medical analysis text into a strict JSON object that conforms to the provided schema.

    MEDICAL ANALYSIS TEXT TO PARSE:
    ---
    {med_llm_op}
    ---

    **Strictly follow the JSON schema provided below. Do not include any text, reasoning, or explanations outside the JSON object.**
    
    OUTPUT SCHEMA INSTRUCTIONS:
    {format_instructions}
    
    JSON OUTPUT:
    """
    )
    
    parsing_chain = parsing_template | llm_model | parser
    
    structured_output: StructuredDiagnosisOutput = parsing_chain.invoke({'med_llm_op': raw_med_output})
    save_diagnosis(patient_symptom, ecg_result, xray_result,blood_result, structured_output.model_dump())

    return {
        "structured_output": structured_output.model_dump(), 
        "status": "success"
    }
