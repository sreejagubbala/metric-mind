import requests

from backend.config import AI_AGENT_URL


def process_question(question: str):

    if not question or not question.strip():
        return {
            "success": False,
            "answer": "Please enter a question.",
            "data": {},
        }

    try:

        response = requests.post(
            f"{AI_AGENT_URL.rstrip('/')}/ask",
            json={
                "question": question.strip()
            },
            timeout=30,
        )

        response.raise_for_status()

        ai_result = response.json()

        return {
            "success": True,
            "answer": ai_result.get(
                "answer",
                "No answer returned by AI Agent."
            ),
            "data": ai_result,
        }

    except requests.exceptions.Timeout:

        return {
            "success": False,
            "answer": "AI Agent request timed out.",
            "data": {},
        }

    except requests.exceptions.ConnectionError as exc:

        print(
            f"AI Agent connection error: {exc}"
        )

        return {
            "success": False,
            "answer": (
                "AI Agent is currently unavailable."
            ),
            "data": {},
        }

    except requests.exceptions.RequestException as exc:

        print(
            f"AI Agent request error: {exc}"
        )

        return {
            "success": False,
            "answer": (
                "Unable to communicate with "
                "the AI Agent."
            ),
            "data": {},
        }

    except Exception as exc:

        print(
            f"AI service error: {exc}"
        )

        return {
            "success": False,
            "answer": (
                "An unexpected error occurred."
            ),
            "data": {},
        }