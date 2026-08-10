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
    chart_type: str | None = None
    chart_title: str | None = None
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

        chart = visualization_agent.determine_chart(
            request.question,
            result["data"]
        )

        chart_type = None

        if chart:
            chart_lower = str(chart).lower()

            if "bar" in chart_lower:
                chart_type = "bar"

            elif "line" in chart_lower:
                chart_type = "line"

            elif "pie" in chart_lower:
                chart_type = "pie"

            elif "scatter" in chart_lower:
                chart_type = "scatter"

        chart_title = None

        if chart_type:
            chart_title = request.question.strip().title()

        return AskResponse(
            question=request.question,
            answer=result["answer"],
            tool_used=result["tool_used"],
            visualization=chart,
            chart_type=chart_type,
            chart_title=chart_title,
            data=result["data"],
        )

    except Exception as exc:

        raise HTTPException(
            status_code=500,
            detail=str(exc)
        )