import re


class QueryAgent:

    def classify(self, question: str) -> str:

        text = question.lower().strip()

         # Monthly revenue
        if any(
            phrase in text
            for phrase in [
                "monthly revenue",
                "revenue by month",
                "revenue per month",
                "monthly sales",
                "sales by month",
                "sales per month",
                "month wise revenue",
                "month-wise revenue",
            ]
        ):
            return "monthly_revenue"


        # Summary
        if any(
            word in text
            for word in [
                "summary",
                "overview",
                "overall",
                "dashboard",
                "performance"
            ]
        ):
            return "summary"

        # Categories
        if any(
            word in text
            for word in [
                "category",
                "categories",
                "product category",
            ]
        ):
            return "categories"

        # Regions
        if any(
            word in text
            for word in [
                "region",
                "regions",
                "regional",
                "state",
                "country",
                "location",
            ]
        ):
            return "regions"

        # Orders
        if any(
            word in text
            for word in [
                "order",
                "orders",
                "order count",
                "number of orders",
            ]
        ):
            return "orders"

        # Profit
        if any(
            word in text
            for word in [
                "profit",
                "profits",
                "profitable",
                "profitability",
                "margin",
            ]
        ):
            return "profit"

        # Sales
        if any(
            word in text
            for word in [
                "sales",
                "sale",
                "revenue",
                "income",
                "selling",
            ]
        ):
            return "sales"

        return "summary"


query_agent = QueryAgent()