from rapidfuzz import process

medicines = [
    "Chlorpheniramine",
    "Piriton",
    "Clopidogrel",
    "Domperidone",
    "Fexofenadine",
    "Bicoside",
    "Ondansetron",
    "Omeprazole",
    "Famotidine",
]

predictions = ["Piritn", "Omeprazol", "Domperidon", "XYZ123"]
THRESHOLD = 80

for pred in predictions:
    best_match, score, _ = process.extractOne(pred, medicines)
    if score >= THRESHOLD:
        print(f"✅ OCR: {pred} -> Match: {best_match} (score: {score:.1f}) [USE RAPIDFUZZ]")
    else:
        print(f"⚠️ OCR: {pred} -> Low score ({score:.1f}) [SEND TO GEMINI]")