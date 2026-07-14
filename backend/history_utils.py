import csv, os, uuid, datetime, json
from sentence_transformers import SentenceTransformer, util

CSV_PATH = "dataset/history.csv"
os.makedirs(os.path.dirname(CSV_PATH), exist_ok=True)
if not os.path.exists(CSV_PATH):
    with open(CSV_PATH, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=[
            "id", "timestamp", "symptoms", "ecg_result",
            "xray_result", "blood_result", "diagnosis_json"
        ])
        writer.writeheader()

_embedder = SentenceTransformer("all-MiniLM-L6-v2")

def save_diagnosis(symptoms, ecg_result, xray_result, blood_result, diagnosis_dict):
    rec = {
        "id": str(uuid.uuid4()),
        "timestamp": datetime.datetime.utcnow().isoformat(),
        "symptoms": symptoms,
        "ecg_result": ecg_result,
        "xray_result": xray_result,
        "blood_result": json.dumps(blood_result),
        "diagnosis_json": json.dumps(diagnosis_dict)
    }
    with open(CSV_PATH, "a", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(rec.keys()))
        writer.writerow(rec)

def retrieve_similar(symptoms, ecg_result, xray_result, blood_result, top_k=3):
    """Return top-k similar past diagnoses as text for RAG prompt"""
    if not os.path.exists(CSV_PATH):
        return ""
    rows = list(csv.DictReader(open(CSV_PATH, encoding="utf-8")))
    if not rows:
        return ""
    q = f"Symptoms: {symptoms}. ECG: {ecg_result}. XRay: {xray_result}. Labs: {blood_result}"
    q_emb = _embedder.encode(q, convert_to_tensor=True)
    corpus = [
        f"Symptoms: {r['symptoms']}. ECG: {r['ecg_result']}. XRay: {r['xray_result']}. Labs: {r['blood_result']}. Diagnosis: {r['diagnosis_json']}"
        for r in rows
    ]
    corpus_emb = _embedder.encode(corpus, convert_to_tensor=True)
    scores = util.pytorch_cos_sim(q_emb, corpus_emb)[0]
    top_idx = scores.argsort(descending=True)[:top_k]
    context = "\n".join([corpus[i] for i in top_idx])
    return context
