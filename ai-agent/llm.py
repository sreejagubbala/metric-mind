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

    # ============================================================
    # MAIN GENERATOR
    # ============================================================

    def generate(
        self,
        question: str,
        data,
    ):

        # --------------------------------------------------------
        # Try OpenAI first
        # --------------------------------------------------------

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

                answer = response.output_text.strip()

                if answer:
                    return answer

            except Exception as exc:

                print(
                    "LLM error:",
                    repr(exc),
                )

        # --------------------------------------------------------
        # Deterministic fallback
        # --------------------------------------------------------

        return self.fallback(
            question,
            data,
        )

    # ============================================================
    # HELPERS
    # ============================================================

    @staticmethod
    def _number(value):

        try:
            return float(value)

        except (
            TypeError,
            ValueError,
        ):
            return 0.0

    @staticmethod
    def _readable_key(key):

        return (
            str(key)
            .replace("_", " ")
            .replace(".", " ")
            .replace("-", " ")
            .title()
        )

    @staticmethod
    def _format_value(value):

        if value is None:
            return ""

        # Format numeric strings
        try:

            number = float(value)

            return f"{number:,.4f}"

        except (
            TypeError,
            ValueError,
        ):
            return str(value)

    # ============================================================
    # FIND IMPORTANT VALUE
    # ============================================================

    def _find_measure(self, row):

        if not isinstance(row, dict):
            return None, None

        preferred = [
            "sales.revenue",
            "sales.profit",
            "sales.orders",
            "sales.customers",
            "sales.quantity_sold",
            "sales.average_discount",
            "sales.profit_margin",
            "sales.average_order_value",
            "sales.average_profit_per_order",
        ]

        for key in preferred:

            if key in row:
                return key, row[key]

        # fallback: find numeric value
        for key, value in row.items():

            try:
                float(value)
                return key, value

            except (
                TypeError,
                ValueError,
            ):
                continue

        return None, None

    # ============================================================
    # FIND DIMENSION
    # ============================================================

    def _find_dimension(
        self,
        row,
    ):

        if not isinstance(row, dict):
            return None, None

        measure_keys = {
            "sales.revenue",
            "sales.profit",
            "sales.orders",
            "sales.customers",
            "sales.quantity_sold",
            "sales.average_discount",
            "sales.profit_margin",
            "sales.average_order_value",
            "sales.average_profit_per_order",
        }

        for key, value in row.items():

            if key not in measure_keys:

                return key, value

        return None, None

    # ============================================================
    # FORMAT SINGLE ROW
    # ============================================================

    def _format_row(
        self,
        row,
    ):

        if not isinstance(row, dict):
            return str(row)

        parts = []

        for key, value in row.items():

            readable = self._readable_key(key)

            formatted = self._format_value(value)

            parts.append(
                f"{readable}: {formatted}"
            )

        return " | ".join(parts)

    # ============================================================
    # DETECT RANKING QUESTION
    # ============================================================

    def _is_highest(self, text):

        return any(
            word in text
            for word in [
                "highest",
                "maximum",
                "max",
                "top",
                "best",
            ]
        )

    def _is_lowest(self, text):

        return any(
            word in text
            for word in [
                "lowest",
                "least",
                "minimum",
                "min",
                "worst",
            ]
        )

    # ============================================================
    # RANKING RESPONSE
    # ============================================================

    def _ranking_answer(
        self,
        question,
        data,
    ):

        text = question.lower()

        if not data:
            return (
                "I could not find analytics data "
                "for this question."
            )

        # --------------------------------------------------------
        # Determine highest / lowest
        # --------------------------------------------------------

        highest = self._is_highest(text)
        lowest = self._is_lowest(text)

        if not highest and not lowest:
            return None

        # --------------------------------------------------------
        # Determine measure
        # --------------------------------------------------------

        if "profit" in text:

            measure = "sales.profit"

        elif (
            "order" in text
            or "orders" in text
        ):

            measure = "sales.orders"

        elif (
            "customer" in text
            or "customers" in text
        ):

            measure = "sales.customers"

        else:

            measure = "sales.revenue"

        # --------------------------------------------------------
        # Find best row
        # --------------------------------------------------------

        valid_rows = [
            row
            for row in data
            if isinstance(row, dict)
            and measure in row
        ]

        if not valid_rows:
            return None

        if highest:

            row = max(
                valid_rows,
                key=lambda r: self._number(
                    r.get(measure)
                ),
            )

        else:

            row = min(
                valid_rows,
                key=lambda r: self._number(
                    r.get(measure)
                ),
            )

        dimension_key, dimension_value = (
            self._find_dimension(row)
        )

        value = row.get(measure)

        # --------------------------------------------------------
        # Human-friendly answer
        # --------------------------------------------------------

        if dimension_value is not None:

            if "profit" in text:

                label = "Profit"

            elif (
                "order" in text
                or "orders" in text
            ):

                label = "Orders"

            elif (
                "customer" in text
                or "customers" in text
            ):

                label = "Customers"

            else:

                label = "Revenue"

            direction = (
                "highest"
                if highest
                else "lowest"
            )

            return (
                f"{self._readable_key(dimension_key)}: "
                f"{dimension_value} | "
                f"{label}: "
                f"{self._format_value(value)}"
            )

        return self._format_row(row)

    # ============================================================
    # TOP N RESPONSE
    # ============================================================

    def _top_n_answer(
        self,
        question,
        data,
    ):

        text = question.lower()

        # Only activate for explicit top-N questions
        if not any(
            phrase in text
            for phrase in [
                "top ",
                "top-",
                "best ",
                "highest selling",
                "highest sales",
            ]
        ):
            return None

        # Don't interfere with "which is highest"
        if (
            "which" in text
            and "highest" in text
        ):
            return None

        if not data:
            return None

        lines = []

        for index, row in enumerate(
            data,
            start=1,
        ):

            if not isinstance(row, dict):
                continue

            dimension_key, dimension_value = (
                self._find_dimension(row)
            )

            measure_key, measure_value = (
                self._find_measure(row)
            )

            if dimension_value is None:
                continue

            if measure_value is None:
                continue

            lines.append(
                f"{index}. "
                f"{self._readable_key(dimension_key)}: "
                f"{dimension_value} | "
                f"{self._readable_key(measure_key)}: "
                f"{self._format_value(measure_value)}"
            )

        if lines:

            return "\n".join(lines)

        return None

    # ============================================================
    # FALLBACK
    # ============================================================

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

        text = question.lower().strip()

        # ========================================================
        # RANKING
        # ========================================================

        ranking = self._ranking_answer(
            question,
            data,
        )

        if ranking:

            return ranking

        # ========================================================
        # TOP N
        # ========================================================

        top_n = self._top_n_answer(
            question,
            data,
        )

        if top_n:

            return top_n

        # ========================================================
        # SIMPLE DICT
        # ========================================================

        if isinstance(data, dict):

            parts = []

            for key, value in data.items():

                if value is None:
                    continue

                readable = self._readable_key(key)

                parts.append(
                    f"{readable}: "
                    f"{self._format_value(value)}"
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

            # ----------------------------------------------------
            # Single result
            # ----------------------------------------------------

            if len(data) == 1:

                return self._format_row(
                    data[0]
                )

            # ----------------------------------------------------
            # Multiple results
            # ----------------------------------------------------

            # For explicit "show/get/list" questions,
            # return all rows rather than hiding them.

            if any(
                phrase in text
                for phrase in [
                    "show",
                    "get",
                    "give",
                    "list",
                    "display",
                    "by ",
                ]
            ):

                lines = []

                for index, row in enumerate(
                    data,
                    start=1,
                ):

                    lines.append(
                        f"{index}. "
                        f"{self._format_row(row)}"
                    )

                return "\n".join(lines)

            # ----------------------------------------------------
            # Otherwise return a useful summary
            # ----------------------------------------------------

            if "profit" in text:

                return (
                    f"I found {len(data)} "
                    "profit-related analytics records."
                )

            if (
                "sales" in text
                or "revenue" in text
            ):

                return (
                    f"I found {len(data)} "
                    "sales-related analytics records."
                )

            if "order" in text:

                return (
                    f"I found {len(data)} "
                    "order-related analytics records."
                )

            return (
                f"I retrieved {len(data)} "
                "analytics records successfully."
            )

        return (
            "I retrieved the requested analytics "
            "data successfully."
        )


llm = LLM()