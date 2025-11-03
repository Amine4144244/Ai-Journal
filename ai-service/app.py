from fastapi import FastAPI, HTTPException
from models import AnalyzeRequest, AnalyzeResponse, SummarizeRequest, SummarizeResponse, InsightsRequest, InsightsResponse
from openrouter_client import OpenRouterClient
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize OpenRouter client
openrouter_client = OpenRouterClient()

@app.post("/ai/analyze", response_model=AnalyzeResponse)
async def analyze(request: AnalyzeRequest):
    try:
        result = openrouter_client.analyze_text(request.text)
        return AnalyzeResponse(
            mood=result["mood"],
            sentiment_score=result["sentiment_score"],
            summary=result["summary"]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/ai/summarize", response_model=SummarizeResponse)
async def summarize(request: SummarizeRequest):
    try:
        digest = openrouter_client.summarize_entries(request.entries, request.timeframe)
        return SummarizeResponse(digest=digest)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/ai/insights", response_model=InsightsResponse)
async def insights(request: InsightsRequest):
    try:
        result = openrouter_client.generate_insights(request.user_id, request.entries)
        return InsightsResponse(
            suggestions=result["suggestions"],
            prompts=result["prompts"]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", 8000)))
