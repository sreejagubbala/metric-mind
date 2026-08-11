from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from agents.reasoning_agent import reasoning_agent
from agents.visualization_agent import visualization_agent


app = FastAPI(
    title="MetricMind AI Agent",
    description="Agentic AI layer for MetricMind",
    version="1.0.0",
)


# ============================================================
# CORS
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# REQUEST
# ============================================================

class AskRequest(BaseModel):

    question: str = Field(
        ...,
        min_length=2,
        max_length=1000,
    )


# ============================================================
# RESPONSE
# ============================================================

class AskResponse(BaseModel):

    question: str

    answer: str

    tool_used: str

    visualization: str

    chart_type: str | None = None

    chart_title: str | None = None

    data: Any | None = None


# ============================================================
# HOME
# ============================================================

@app.get("/")
async def home():

    return {
        "project": "MetricMind",
        "service": "AI Agent",
        "status": "running",
    }


# ============================================================
# HEALTH
# ============================================================

@app.get("/health")
async def health():

    return {
        "status": "healthy",
        "service": "ai-agent",
    }


# ============================================================
# ASK
# ============================================================

@app.post(
    "/ask",
    response_model=AskResponse,
)
async def ask(request: AskRequest):

    try:

        # --------------------------------------------------------
        # Get analytics result
        # --------------------------------------------------------

        result = await reasoning_agent.process(
            request.question
        )

        data = result.get("data", [])

        # --------------------------------------------------------
        # Determine chart
        # --------------------------------------------------------

        chart = visualization_agent.determine_chart(
            request.question,
            data,
        )

        if chart == "none":
            chart_type = None
        else:
            chart_type = chart

        # --------------------------------------------------------
        # Chart title
        # --------------------------------------------------------

        chart_title = None

        if chart_type:

            chart_title = (
                request.question
                .strip()
                .title()
            )

        # --------------------------------------------------------
        # Response
        # --------------------------------------------------------

        return AskResponse(
            question=request.question,

            answer=result.get(
                "answer",
                "No answer available.",
            ),

            tool_used=result.get(
                "tool_used",
                "unknown",
            ),

            visualization=chart,

            chart_type=chart_type,

            chart_title=chart_title,

            data=data,
        )

    except Exception as exc:

        print(
            "AI Agent Error:",
            repr(exc),
        )

        raise HTTPException(
            status_code=500,
            detail=str(exc),
        )