from typing import Any

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from agents.reasoning_agent import reasoning_agent
from agents.visualization_agent import visualization_agent


app = FastAPI(
    title="MetricMind AI Agent",
    description="Agentic AI layer for MetricMind",
    version="1.0.0",
)


class AskRequest(BaseModel):

    question: str = Field(
        ...,
        min_length=2,
        max_length=1000
    )


class AskResponse(BaseModel):

    question: str
    answer: str
    tool_used: str
    visualization: str
    data: Any | None = None


@app.get("/")
async def home():

    return {
        "project": "MetricMind",
        "service": "AI Agent",
        "status": "running",
    }


@app.get("/health")
async def health():

    return {
        "status": "healthy",
        "service": "ai-agent",
    }


@app.post(
    "/ask",
    response_model=AskResponse
)
async def ask(request: AskRequest):

    try:

        result = await reasoning_agent.process(
            request.question
        )

        chart = (
            visualization_agent.determine_chart(
                request.question,
                result["data"]
            )
        )

        return AskResponse(
            question=request.question,
            answer=result["answer"],
            tool_used=result["tool_used"],
            visualization=chart,
            data=result["data"],
        )

    except Exception as exc:

        raise HTTPException(
            status_code=500,
            detail=str(exc)
        )