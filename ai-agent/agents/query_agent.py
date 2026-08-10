class QueryAgent:

    def classify(
        self,
        question: str
    ) -> str:

        text = question.lower().strip()

        # ==========================================
        # SCATTER: Sales vs Profit
        # ==========================================

        if any(
            phrase in text
            for phrase in [
                "sales vs profit",
                "profit vs sales",
                "sales and profit relationship",
                "sales profit relationship",
                "relationship between sales and profit",
                "correlation between sales and profit",
                "sales profit correlation",
            ]
        ):
            return "sales_vs_profit"

        # ==========================================
        # SCATTER: Discount vs Profit
        # ==========================================

        if any(
            phrase in text
            for phrase in [
                "discount vs profit",
                "profit vs discount",
                "discount and profit relationship",
                "discount profit relationship",
                "relationship between discount and profit",
                "correlation between discount and profit",
                "discount profit correlation",
            ]
        ):
            return "discount_vs_profit"

        # ==========================================
        # SCATTER: Quantity vs Sales
        # ==========================================

        if any(
            phrase in text
            for phrase in [
                "quantity vs sales",
                "sales vs quantity",
                "quantity and sales relationship",
                "quantity sales relationship",
                "relationship between quantity and sales",
                "correlation between quantity and sales",
                "quantity sales correlation",
            ]
        ):
            return "quantity_vs_sales"

        # ==========================================
        # Monthly Revenue / Time Series
        # ==========================================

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
            return "monthly_revenue"

        # ==========================================
        # Summary
        # ==========================================

        if any(
            word in text
            for word in [
                "summary",
                "overview",
                "overall",
                "dashboard",
                "performance",
            ]
        ):
            return "summary"

        # ==========================================
        # Categories
        # ==========================================

        if any(
            word in text
            for word in [
                "category",
                "categories",
                "product category",
                "product categories",
            ]
        ):
            return "categories"

        # ==========================================
        # Regions
        # ==========================================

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

        # ==========================================
        # Orders
        # ==========================================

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

        # ==========================================
        # Profit
        # ==========================================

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

        # ==========================================
        # Sales
        # ==========================================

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

        # ==========================================
        # Default
        # ==========================================

        return "summary"


query_agent = QueryAgent()
