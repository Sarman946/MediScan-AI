import pdfplumber
import re
from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from dotenv import load_dotenv
import json

load_dotenv()
model = ChatGroq(model="moonshotai/Kimi-K2-Instruct-0905")  

def extract_text_from_pdf(pdf_path):
    """Simple PDF text extractor"""
    text = ""
   
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
   
    return text

def clean_lab_report_text(raw_text):
    """Clean and filter lab report text to focus on medical content"""
   
    text = re.sub(r'Page \d+ of \d+', '', raw_text)
    text = re.sub(r'\*WM17SPF\*', '', text)
    text = re.sub(r'AHEEEHAPMCIOAAMGABHMKINKAHPEFLFCNKKOAFPCJGCJOPAHEEEHA.*', '', text, flags=re.DOTALL)
    text = re.sub(r'IMPORTANT INSTRUCTIONS.*', '', text, flags=re.DOTALL)
    text = re.sub(r'\n{3,}', '\n\n', text)
    text = re.sub(r' {3,}', ' ', text)
   
    return text.strip()

def blood_report_text(pdf_path):
    raw_text = extract_text_from_pdf(pdf_path)
    cleaned_text = clean_lab_report_text(raw_text)
    return cleaned_text


template = PromptTemplate(
    input_variables=["lab_text"],
    template="""You are a specialized medical data extraction engine. Extract structured information from lab reports and output it in valid JSON format.

CRITICAL INSTRUCTIONS:
1. Extract ONLY medical data - ignore headers, footers, administrative text
2. Output ONLY valid JSON - no explanations, code blocks, or additional text
3. If a value is not found, use null instead of guessing
4. Preserve exact numerical values and units
5. Extract all test results with their reference ranges
6. Maintain accuracy - medical data must be precise

Output JSON structure:
{{
    "patient_info": {{
        "name": "string or null",
        "lab_no": "string or null", 
        "age": "string or null",
        "gender": "string or null",
        "collected_date": "string or null",
        "reported_date": "string or null"
    }},
    "test_results": [
        {{
            "test_name": "string",
            "result_value": "number or string",
            "unit": "string or null",
            "reference_range": "string or null",
            "flag": "string or null",
            "category": "string or null"
        }}
    ],
    "interpretations": [
        {{
            "test_category": "string",
            "interpretation": "string",
            "clinical_notes": "string or null"
        }}
    ]
}}

Lab Report Text:
{lab_text}

Extract the medical data and format as JSON only:"""
)


output_parser = JsonOutputParser()


extraction_chain = template | model | output_parser

def extract_blood_data(pdf_path):
    """Complete function to extract structured data from lab report PDF"""  
    cleaned_text = blood_report_text(pdf_path)
    result = extraction_chain.invoke({"lab_text": cleaned_text})
        
    return result
