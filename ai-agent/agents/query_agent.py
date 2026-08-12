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
        # MONTHLY RANKING
        # IMPORTANT:
        # These checks MUST come before normal monthly checks.
        # ============================================================

        # ------------------------------------------------------------
        # HIGHEST PROFIT MONTH
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "highest profit month",
                "month with the highest profit",
                "month has the highest profit",
                "month with highest profit",
                "most profitable month",
                "best month by profit",
                "top month by profit",
                "maximum profit month",
                "month with maximum profit",
            ]
        ):
            return "highest_profit_month"


        # ------------------------------------------------------------
        # LOWEST PROFIT MONTH
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "lowest profit month",
                "month with the lowest profit",
                "month has the lowest profit",
                "month with lowest profit",
                "least profitable month",
                "worst month by profit",
                "bottom month by profit",
                "minimum profit month",
                "month with minimum profit",
                "least profit in which month",
                "least profit month",
            ]
        ):
            return "lowest_profit_month"


        # ------------------------------------------------------------
        # HIGHEST SALES MONTH
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "highest sales month",
                "month with the highest sales",
                "month has the highest sales",
                "month with highest sales",
                "best month by sales",
                "top month by sales",
                "maximum sales month",
                "month with maximum sales",
            ]
        ):
            return "highest_sales_month"


        # ------------------------------------------------------------
        # LOWEST SALES MONTH
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "lowest sales month",
                "month with the lowest sales",
                "month has the lowest sales",
                "month with lowest sales",
                "worst month by sales",
                "bottom month by sales",
                "minimum sales month",
                "month with minimum sales",
            ]
        ):
            return "lowest_sales_month"


        # ------------------------------------------------------------
        # HIGHEST REVENUE MONTH
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "highest revenue month",
                "month with the highest revenue",
                "month has the highest revenue",
                "month with highest revenue",
                "best month by revenue",
                "top month by revenue",
                "maximum revenue month",
                "month with maximum revenue",
            ]
        ):
            return "highest_revenue_month"


        # ------------------------------------------------------------
        # LOWEST REVENUE MONTH
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "lowest revenue month",
                "month with the lowest revenue",
                "month has the lowest revenue",
                "month with lowest revenue",
                "worst month by revenue",
                "bottom month by revenue",
                "minimum revenue month",
                "month with minimum revenue",
            ]
        ):
            return "lowest_revenue_month"


        # ============================================================
        # CATEGORY RANKING
        # IMPORTANT:
        # These checks MUST come before normal CATEGORY check.
        # ============================================================

        # ------------------------------------------------------------
        # HIGHEST SALES CATEGORY
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "highest sales category",
                "category with the highest sales",
                "category has the highest sales",
                "category with highest sales",
                "highest selling category",
                "top category by sales",
                "best category by sales",
                "category with most sales",
                "category with maximum sales",
                "maximum sales category",
            ]
        ):
            return "highest_sales_category"


        # ------------------------------------------------------------
        # LOWEST SALES CATEGORY
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "lowest sales category",
                "category with the lowest sales",
                "category has the lowest sales",
                "category with lowest sales",
                "lowest selling category",
                "bottom category by sales",
                "worst category by sales",
                "category with least sales",
                "category with minimum sales",
                "minimum sales category",
            ]
        ):
            return "lowest_sales_category"


        # ------------------------------------------------------------
        # HIGHEST PROFIT CATEGORY
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "highest profit category",
                "category with the highest profit",
                "category has the highest profit",
                "category with highest profit",
                "most profitable category",
                "top category by profit",
                "best category by profit",
                "category with most profit",
                "category with maximum profit",
                "maximum profit category",
            ]
        ):
            return "highest_profit_category"


        # ------------------------------------------------------------
        # LOWEST PROFIT CATEGORY
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "lowest profit category",
                "category with the lowest profit",
                "category has the lowest profit",
                "category with lowest profit",
                "least profitable category",
                "bottom category by profit",
                "worst category by profit",
                "category with least profit",
                "category with minimum profit",
                "minimum profit category",
            ]
        ):
            return "lowest_profit_category"


        # ------------------------------------------------------------
        # HIGHEST ORDERS CATEGORY
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "highest orders category",
                "category with the highest orders",
                "category has the highest orders",
                "category with most orders",
                "top category by orders",
                "best category by orders",
                "maximum orders category",
            ]
        ):
            return "highest_orders_category"


        # ------------------------------------------------------------
        # LOWEST ORDERS CATEGORY
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "lowest orders category",
                "category with the lowest orders",
                "category has the lowest orders",
                "category with least orders",
                "bottom category by orders",
                "worst category by orders",
                "minimum orders category",
            ]
        ):
            return "lowest_orders_category"


        # ============================================================
        # REGION RANKING
        # IMPORTANT:
        # These checks MUST come before normal REGION check.
        # ============================================================

        # ------------------------------------------------------------
        # HIGHEST SALES REGION
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "highest sales region",
                "region with the highest sales",
                "region has the highest sales",
                "region with highest sales",
                "highest selling region",
                "top region by sales",
                "best region by sales",
                "region with most sales",
                "region with maximum sales",
                "maximum sales region",
                "which region has highest sales",
                "which region has the highest sales",
            ]
        ):
            return "highest_sales_region"


        # ------------------------------------------------------------
        # LOWEST SALES REGION
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "lowest sales region",
                "region with the lowest sales",
                "region has the lowest sales",
                "region with lowest sales",
                "lowest selling region",
                "bottom region by sales",
                "worst region by sales",
                "region with least sales",
                "region with minimum sales",
                "minimum sales region",
                "which region has lowest sales",
                "which region has the lowest sales",
            ]
        ):
            return "lowest_sales_region"


        # ------------------------------------------------------------
        # HIGHEST PROFIT REGION
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "highest profit region",
                "region with the highest profit",
                "region has the highest profit",
                "region with highest profit",
                "most profitable region",
                "top region by profit",
                "best region by profit",
                "region with most profit",
                "region with maximum profit",
                "maximum profit region",
                "which region has highest profit",
                "which region has the highest profit",
            ]
        ):
            return "highest_profit_region"


        # ------------------------------------------------------------
        # LOWEST PROFIT REGION
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "lowest profit region",
                "region with the lowest profit",
                "region has the lowest profit",
                "region with lowest profit",
                "least profitable region",
                "bottom region by profit",
                "worst region by profit",
                "region with least profit",
                "region with minimum profit",
                "minimum profit region",
                "which region has lowest profit",
                "which region has the lowest profit",
                "least profit region",
            ]
        ):
            return "lowest_profit_region"


        # ------------------------------------------------------------
        # HIGHEST ORDERS REGION
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "highest orders region",
                "region with the highest orders",
                "region has the highest orders",
                "region with most orders",
                "top region by orders",
                "best region by orders",
                "maximum orders region",
                "which region has highest orders",
            ]
        ):
            return "highest_orders_region"


        # ------------------------------------------------------------
        # LOWEST ORDERS REGION
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "lowest orders region",
                "region with the lowest orders",
                "region has the lowest orders",
                "region with least orders",
                "bottom region by orders",
                "worst region by orders",
                "minimum orders region",
                "which region has lowest orders",
            ]
        ):
            return "lowest_orders_region"


        # ============================================================
        # MONTHLY NORMAL QUERIES
        # ============================================================

        # ------------------------------------------------------------
        # MONTHLY PROFIT
        # ------------------------------------------------------------

        if any(
            phrase in text
            for phrase in [
                "monthly profit",
                "profit by month",
                "profit per month",
                "month wise profit",
                "month-wise profit",
                "profit each month",
            ]
        ):
            return "monthly_profit"


        # ------------------------------------------------------------
        # MONTHLY REVENUE / SALES
        # ------------------------------------------------------------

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
        # CATEGORY NORMAL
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
        # REGION NORMAL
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
        # CUSTOMERS
        # ============================================================

        if any(
            word in text
            for word in [
                "customer",
                "customers",
                "number of customers",
                "customer count",
            ]
        ):
            return "customers"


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


        # ============================================================
        # DEFAULT
        # ============================================================

        return "summary"


query_agent = QueryAgent()