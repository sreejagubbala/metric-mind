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
        data
    ):

        if not self.client:

            return self.fallback(
                question,
                data
            )

        data_text = json.dumps(
            data,
            indent=2,
            default=str
        )

        prompt = REASONING_PROMPT.format(
            question=question,
            data=data_text
        )

        response = self.client.responses.create(
            model=OPENAI_MODEL,
            instructions=SYSTEM_PROMPT,
            input=prompt,
        )

        return response.output_text.strip()

    def fallback(
        self,
        question: str,
        data
    ):

        if not data:

            return (
                "I could not find analytics data "
                "for this question."
            )

        if isinstance(data, dict):

            important_fields = [
                "total_sales",
                "sales",
                "total_profit",
                "profit",
                "total_orders",
                "orders",
            ]

            for field in important_fields:

                if field in data:

                    value = data[field]

                    readable = (
                        field
                        .replace("_", " ")
                        .title()
                    )

                    return (
                        f"{readable}: {value}"
                    )

        return (
            "I retrieved the requested analytics "
            "data successfully."
        )


llm = LLM()