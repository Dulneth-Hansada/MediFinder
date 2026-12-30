from fastapi import FastAPI
from pydantic import BaseModel
from matcher import match_medicine

app = FastAPI(title="MediFinder AI Matcher")


class MatchRequest(BaseModel):
    ocr_text: str


@app.post("/match")
def match_endpoint(payload: MatchRequest):
    return match_medicine(payload.ocr_text)