class VisualizationAgent:

    def determine_chart(
        self,
        question: str,
        data
    ):

        text = question.lower()

        # Monthly revenue / time series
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
                "trend",
                "over time",
            ]
        ):
            return "line"

        # Distribution
        if any(
            word in text
            for word in [
                "distribution",
                "share",
                "percentage",
                "proportion",
                "breakdown",
            ]
        ):
            return "pie"

        # Comparisons
        if any(
            word in text
            for word in [
                "compare",
                "comparison",
                "highest",
                "lowest",
                "top",
                "best",
                "worst",
                "by region",
                "by category",
            ]
        ):
            return "bar"

        return "none"


visualization_agent = VisualizationAgent()