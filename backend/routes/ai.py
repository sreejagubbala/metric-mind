from fastapi import APIRouter, Depends
from pydantic import BaseModel

from backend.services.ai_service import (
    process_question
)

from backend.utils.auth import (
    get_current_user
)


router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


class QuestionRequest(BaseModel):
    question: str


@router.post("/ask")
def ask_question(
    request: QuestionRequest,
    current_user=Depends(
        get_current_user
    ),
):

    result = process_question(
        request.question
    )

    ai_result = result.get(
        "data",
        {}
    )

    return {
        "question": request.question,

        "answer": result.get(
            "answer",
            "No answer returned."
        ),

        "success": result.get(
            "success",
            False
        ),

        "chart_type": ai_result.get(
            "visualization",
            "none"
        ),

        "chart_title": ai_result.get(
            "chart_title",
            None
        ),

        "data": ai_result.get(
            "data",
            []
        ),

        "tool_used": ai_result.get(
            "tool_used",
            ""
        ),

        "user": current_user.username,
    }