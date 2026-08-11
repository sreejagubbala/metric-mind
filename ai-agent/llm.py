import json

from openai import OpenAI

from config import (
    OPENAI_API_KEY,
    OPENAI_MODEL,
)

from prompts import (
    SYSTEM_PROMPT,
    REASONING_PROMPT,
)


class LLM:

    def __init__(self):

        self.client = None

        if OPENAI_API_KEY:

            self.client = OpenAI(
                api_key=OPENAI_API_KEY
            )

    def is_available(self):

        return self.client is not None

    def generate(
        self,
        question: str,
        data,
    ):

        # ========================================================
        # OPENAI
        # ========================================================

        if self.client:

            try:

                data_text = json.dumps(
                    data,
                    indent=2,
                    default=str,
                )

                prompt = REASONING_PROMPT.format(
                    question=question,
                    data=data_text,
                )

                response = self.client.responses.create(
                    model=OPENAI_MODEL,
                    instructions=SYSTEM_PROMPT,
                    input=prompt,
                )

                return response.output_text.strip()

            except Exception as exc:

                print(
                    "LLM error:",
                    repr(exc),
                )

        # ========================================================
        # FALLBACK
        # ========================================================

        return self.fallback(
            question,
            data,
        )

    def fallback(
        self,
        question: str,
        data,
    ):

        if not data:

            return (
                "I could not find analytics data "
                "for this question."
            )

        text = question.lower()

        # ========================================================
        # SIMPLE DICT
        # ========================================================

        if isinstance(data, dict):

            parts = []

            for key, value in data.items():

                if value is None:
                    continue

                readable = (
                    str(key)
                    .replace("_", " ")
                    .replace(".", " ")
                    .title()
                )

                parts.append(
                    f"{readable}: {value}"
                )

            if parts:

                return " | ".join(parts)

        # ========================================================
        # LIST
        # ========================================================

        if isinstance(data, list):

            if len(data) == 0:

                return (
                    "I could not find analytics data "
                    "for this question."
                )

            # -----------------------------------------------
            # Single result
            # -----------------------------------------------

            if len(data) == 1:

                row = data[0]

                if isinstance(row, dict):

                    parts = []

                    for key, value in row.items():

                        readable = (
                            str(key)
                            .replace("_", " ")
                            .replace(".", " ")
                            .title()
                        )

                        parts.append(
                            f"{readable}: {value}"
                        )

                    return " | ".join(parts)

            # -----------------------------------------------
            # Multiple results
            # -----------------------------------------------

            if "profit" in text:

                return (
                    f"I found {len(data)} profit-related "
                    "analytics records."
                )

            if "sales" in text or "revenue" in text:

                return (
                    f"I found {len(data)} sales-related "
                    "analytics records."
                )

            if "order" in text:

                return (
                    f"I found {len(data)} order-related "
                    "analytics records."
                )

            return (
                f"I retrieved {len(data)} analytics "
                "records successfully."
            )

        return (
            "I retrieved the requested analytics "
            "data successfully."
        )


llm = LLM()