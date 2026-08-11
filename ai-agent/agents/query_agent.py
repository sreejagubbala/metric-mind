class QueryAgent:

    def classify(self, question: str) -> str:

        text = question.lower().strip()

        # ============================================================
        # SALES VS PROFIT
        # ============================================================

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

        # ============================================================
        # DISCOUNT VS PROFIT
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "discount vs profit",
                "profit vs discount",
                "discount and profit relationship",
                "discount profit relationship",
                "relationship between discount and profit",
                "correlation between discount and profit",
            ]
        ):
            return "discount_vs_profit"

        # ============================================================
        # QUANTITY VS SALES
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "quantity vs sales",
                "sales vs quantity",
                "quantity and sales",
                "quantity sales relationship",
                "relationship between quantity and sales",
                "correlation between quantity and sales",
            ]
        ):
            return "quantity_vs_sales"

        # ============================================================
        # MONTHLY
        # ============================================================
        
        # ============================================================
        # MONTHLY PROFIT
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "monthly profit",
                "profit by month",
                "profit per month",
                "month wise profit",
                "month-wise profit",
            ]
        ):
            return "monthly_profit"


        # ============================================================
        # MONTHLY REVENUE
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
                "monthly orders",
                "orders by month",
                "trend",
                "over time",
            ]
        ):
            return "monthly_revenue"

        # ============================================================
        # SUMMARY
        # ============================================================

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

        # ============================================================
        # CATEGORY
        # ============================================================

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

        # ============================================================
        # REGION
        # ============================================================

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

        # ============================================================
        # ORDERS
        # ============================================================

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

        # ============================================================
        # PROFIT
        # ============================================================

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

        # ============================================================
        # SALES
        # ============================================================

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