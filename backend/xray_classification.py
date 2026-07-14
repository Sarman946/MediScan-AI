from PIL import Image
import torch
from transformers import AutoImageProcessor, AutoModelForImageClassification
from dotenv import load_dotenv


load_dotenv()

processor = AutoImageProcessor.from_pretrained("codewithdark/vit-chest-xray")
model = AutoModelForImageClassification.from_pretrained("codewithdark/vit-chest-xray")

label_columns = ['Cardiomegaly', 'Edema', 'Consolidation', 'Pneumonia', 'No Finding']


def xray_classifier(image_path):
    
    image = Image.open(image_path)

    if image.mode != 'RGB':
        image = image.convert('RGB')
        print("Image converted to RGB.")

    inputs = processor(images=image, return_tensors="pt")

    with torch.no_grad():  
        outputs = model(**inputs)

    logits = outputs.logits  
    predicted_class_idx = torch.argmax(logits, dim=-1).item()  

    predicted_class_label = label_columns[predicted_class_idx]

    return  predicted_class_label

