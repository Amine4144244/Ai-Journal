from pydantic import BaseModel
from typing import List, Optional

class AnalyzeRequest(BaseModel):
    text: str

class AnalyzeResponse(BaseModel):
    mood: str
    sentiment_score: float
    summary: str

class SummarizeRequest(BaseModel):
    entries: List[dict]
    timeframe: str

class SummarizeResponse(BaseModel):
    digest: str

class InsightsRequest(BaseModel):
    user_id: str
    entries: List[dict]

class InsightsResponse(BaseModel):
    suggestions: List[str]
    prompts: List[str]
