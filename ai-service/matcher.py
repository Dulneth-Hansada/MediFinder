import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai
from rapidfuzz import fuzz, process

load_dotenv()

THRESHOLD = 80
MODEL_NAME = "gemini-3.5-flash-lite"

_api_key = os.getenv("GEMINI_API_KEY")
_client = genai.Client(api_key=_api_key) if _api_key else None

_medicines_path = Path(__file__).parent / "medicines.txt"
MEDICINES = [
    line.strip()
    for line in _medicines_path.read_text(encoding="utf-8").splitlines()
    if line.strip()
]
MEDICINES_LOWER = [m.lower() for m in MEDICINES]


def match_medicine(ocr_text: str) -> dict:
    cleaned = ocr_text.strip()
    if not cleaned:
        return {"input": ocr_text, "match": "UNKNOWN", "source": "empty", "score": 0.0}

    _, score, idx = process.extractOne(
        cleaned.lower(),
        MEDICINES_LOWER,
        scorer=fuzz.WRatio,
    )
    best_match = MEDICINES[idx]

    if score >= THRESHOLD:
        return {
            "input": ocr_text,
            "match": best_match,
            "source": "rapidfuzz",
            "score": round(float(score), 1),
        }

    if not _client:
        return {
            "input": ocr_text,
            "match": "UNKNOWN",
            "source": "missing_api_key",
            "score": round(float(score), 1),
        }

    prompt = (
        "You are a pharmacy prescription assistant. "
        "Given an OCR reading from a handwritten prescription, pick the closest valid medicine "
        "from the allowed list below. If it is clearly not a medicine or unreadable, reply UNKNOWN.\n"
        f"Allowed medicines: {', '.join(MEDICINES)}\n"
        f"OCR reading: {cleaned}\n"
        "Reply with ONLY the medicine name or UNKNOWN."
    )
    response = _client.models.generate_content(
        model=MODEL_NAME,
        contents=prompt,
    )
    gemini_match = (response.text or "UNKNOWN").strip()

    return {
        "input": ocr_text,
        "match": gemini_match,
        "source": "gemini",
        "score": round(float(score), 1),
    }