class VisualizationAgent:

    def determine_chart(self, question: str, data):

        text = question.lower().strip()

        # ============================================================
        # SCATTER
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "sales vs profit",
                "profit vs sales",
                "sales and profit relationship",
                "sales profit relationship",
                "discount vs profit",
                "profit vs discount",
                "sales vs discount",
                "discount vs sales",
                "quantity vs sales",
                "sales vs quantity",
                "quantity and sales relationship",
                "relationship between sales and profit",
                "relationship between sales and discount",
                "relationship between discount and profit",
                "relationship between quantity and sales",
                "correlation between sales and profit",
                "correlation between sales and discount",
                "correlation between discount and profit",
                "correlation between quantity and sales",
                "correlation",
            ]
        ):
            return "scatter"

        # ============================================================
        # LINE
        # ============================================================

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
                "monthly profit",
                "profit by month",
                "profit per month",
                "monthly orders",
                "orders by month",
                "trend",
                "over time",
            ]
        ):
            return "line"

        # ============================================================
        # PIE
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "sales distribution",
                "profit distribution",
                "orders distribution",
                "revenue distribution",
                "sales share",
                "profit share",
                "revenue share",
                "sales breakdown",
                "profit breakdown",
                "revenue breakdown",
                "sales mix",
                "revenue mix",
                "profit mix",
                "distribution",
                "proportion",
                "percentage",
            ]
        ):
            return "pie"

        # ============================================================
        # BAR
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "sales by region",
                "profit by region",
                "orders by region",
                "revenue by region",
                "sales by category",
                "profit by category",
                "orders by category",
                "revenue by category",
                "region wise sales",
                "region-wise sales",
                "region wise profit",
                "region-wise profit",
                "category wise sales",
                "category-wise sales",
                "category wise profit",
                "category-wise profit",
                "by region",
                "by category",
                "categories",
                "regions",
                "compare",
                "comparison",
                "highest",
                "lowest",
                "top",
                "best",
                "worst",
            ]
        ):
            return "bar"

        # ============================================================
        # NO CHART
        # ============================================================

        return "none"


visualization_agent = VisualizationAgent()