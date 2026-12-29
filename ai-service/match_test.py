import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai
from rapidfuzz import fuzz, process

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=api_key) if api_key else None

medicines_path = Path(__file__).parent / "medicines.txt"
medicines = [
    line.strip()
    for line in medicines_path.read_text(encoding="utf-8").splitlines()
    if line.strip()
]
medicines_lower = [m.lower() for m in medicines]

predictions = ["Piritn", "Omeprazol", "Domperidon", "XYZ123"]
THRESHOLD = 80


def verify_with_gemini(ocr_text: str, candidates: list[str]) -> str:
    if not client:
        return "UNKNOWN (no GEMINI_API_KEY)"

    prompt = (
        "You are a pharmacy prescription assistant. "
        "Given an OCR reading from a handwritten prescription, pick the closest valid medicine "
        "from the allowed list below. If it is clearly not a medicine or unreadable, reply UNKNOWN.\n"
        f"Allowed medicines: {', '.join(candidates)}\n"
        f"OCR reading: {ocr_text}\n"
        "Reply with ONLY the medicine name or UNKNOWN."
    )
    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt,
    )
    return (response.text or "UNKNOWN").strip()


for pred in predictions:
    best_match_lower, score, idx = process.extractOne(
        pred.lower(),
        medicines_lower,
        scorer=fuzz.WRatio,
    )
    best_match = medicines[idx]

    if score >= THRESHOLD:
        print(f"✅ OCR: {pred} -> Match: {best_match} (score: {score:.1f}) [USE RAPIDFUZZ]")
    else:
        gemini_result = verify_with_gemini(pred, medicines)
        print(
            f"⚠️ OCR: {pred} -> Low score ({score:.1f}) | Gemini: {gemini_result}"
        )