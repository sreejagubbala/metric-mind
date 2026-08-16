import requests

from backend.config import AI_AGENT_URL


def process_question(question: str):

    if not question or not question.strip():
        return {
            "success": False,
            "answer": "Please enter a question.",
            "chart_type": "none",
            "chart_title": None,
            "visualization": "none",
            "data": [],
            "tool_used": "",
        }

    try:
        response = requests.post(
            f"{AI_AGENT_URL.rstrip('/')}/ask",
            json={
                "question": question.strip()
            },
            timeout=60,
        )

        response.raise_for_status()

        ai_result = response.json()

        return {
            "success": True,

            "answer": ai_result.get(
                "answer",
                "No answer returned by AI Agent."
            ),

            "chart_type": ai_result.get(
                "chart_type"
            ),

            "chart_title": ai_result.get(
                "chart_title"
            ),

            "visualization": ai_result.get(
                "visualization",
                "none"
            ),

            "data": ai_result.get(
                "data",
                []
            ),

            "tool_used": ai_result.get(
                "tool_used",
                ""
            ),
        }

    except requests.exceptions.Timeout:

        return {
            "success": False,
            "answer": "AI Agent request timed out.",
            "chart_type": "none",
            "chart_title": None,
            "visualization": "none",
            "data": [],
            "tool_used": "",
        }

    except requests.exceptions.ConnectionError as exc:

        print(
            f"AI Agent connection error: {exc}"
        )

        return {
            "success": False,
            "answer": "AI Agent is currently unavailable.",
            "chart_type": "none",
            "chart_title": None,
            "visualization": "none",
            "data": [],
            "tool_used": "",
        }

    except requests.exceptions.RequestException as exc:

        print(
            f"AI Agent request error: {exc}"
        )

        return {
            "success": False,
            "answer": "Unable to communicate with the AI Agent.",
            "chart_type": "none",
            "chart_title": None,
            "visualization": "none",
            "data": [],
            "tool_used": "",
        }

    except Exception as exc:

        print(
            f"AI service error: {exc}"
        )

        return {
            "success": False,
            "answer": "An unexpected error occurred.",
            "chart_type": "none",
            "chart_title": None,
            "visualization": "none",
            "data": [],
            "tool_used": "",
        }