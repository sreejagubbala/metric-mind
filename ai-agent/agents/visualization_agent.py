class VisualizationAgent:

    def determine_chart(
        self,
        question: str,
        data
    ):

        text = question.lower().strip()

        # =================================
        # SCATTER CHART
        # =================================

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

                "relationship between sales and profit",
                "relationship between sales and discount",
                "relationship between discount and profit",

                "correlation between sales and profit",
                "correlation between sales and discount",
                "correlation between discount and profit",

                "correlation",
            ]
        ):
            return "scatter"

        # =================================
        # LINE CHART
        # =================================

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

        # =================================
        # PIE CHART
        # =================================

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

                "percentage",
                "proportion",

                "sales breakdown",
                "profit breakdown",
                "revenue breakdown",

                "sales mix",
                "revenue mix",
                "profit mix",

                "distribution",
            ]
        ):
            return "pie"

        # =================================
        # REGION BAR CHART
        # =================================

        if any(
            phrase in text
            for phrase in [
                "sales by region",
                "profit by region",
                "orders by region",
                "revenue by region",

                "region wise sales",
                "region-wise sales",

                "region wise profit",
                "region-wise profit",

                "region wise orders",
                "region-wise orders",

                "region data",
                "regions data",

                "by region",
            ]
        ):
            return "bar"

        # =================================
        # CATEGORY BAR CHART
        # =================================

        if any(
            phrase in text
            for phrase in [
                "sales by category",
                "profit by category",
                "orders by category",
                "revenue by category",

                "category wise sales",
                "category-wise sales",

                "category wise profit",
                "category-wise profit",

                "category wise orders",
                "category-wise orders",

                "category data",
                "categories data",

                "categories",
                "by category",
            ]
        ):
            return "bar"

        # =================================
        # GENERAL COMPARISON BAR CHART
        # =================================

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
            ]
        ):
            return "bar"

        # =================================
        # NO CHART
        # =================================

        return "none"


visualization_agent = VisualizationAgent()