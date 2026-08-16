class QueryAgent:

    def classify(self, question: str) -> str:

        text = question.lower().strip()

        # ============================================================
        # NORMALIZE
        # ============================================================

        text = text.replace("-", " ")
        text = " ".join(text.split())

        # ============================================================
        # FOLLOW-UP QUESTIONS
        # ============================================================

        # These require previous conversation context.
        if text in {
            "give it",
            "show it",
            "show me",
            "give me that",
            "what about it",
            "tell me that",
            "display it",
        }:
            return "follow_up"

        # ============================================================
        # SALES VS PROFIT
        # ============================================================

        if (
            "sales vs profit" in text
            or "sales and profit" in text
            or "compare sales and profit" in text
            or "compare sales vs profit" in text
        ):
            return "sales_vs_profit"

        # ============================================================
        # DISCOUNT VS PROFIT
        # ============================================================

        if (
            "discount vs profit" in text
            or "discount and profit" in text
            or "compare discount and profit" in text
        ):
            return "discount_vs_profit"

        # ============================================================
        # QUANTITY VS SALES
        # ============================================================

        if (
            "quantity vs sales" in text
            or "quantity and sales" in text
            or "compare quantity and sales" in text
        ):
            return "quantity_vs_sales"

        # ============================================================
        # CUSTOMER + SALES
        # ============================================================

        if "customer" in text:

            # Highest customer sales
            if any(
                word in text
                for word in [
                    "highest",
                    "top",
                    "best",
                    "maximum",
                    "max",
                    "most",
                ]
            ) and any(
                word in text
                for word in [
                    "sales",
                    "revenue",
                ]
            ):
                return "highest_sales_customer"

            # Lowest customer sales
            if any(
                word in text
                for word in [
                    "lowest",
                    "least",
                    "minimum",
                    "min",
                    "worst",
                ]
            ) and any(
                word in text
                for word in [
                    "sales",
                    "revenue",
                ]
            ):
                return "lowest_sales_customer"

            # Top 5 customers
            if any(
                phrase in text
                for phrase in [
                    "top 5 customers",
                    "top five customers",
                    "5 top customers",
                    "best 5 customers",
                ]
            ):
                return "top_5_customers"

            # Customer sales
            if any(
                word in text
                for word in [
                    "sales",
                    "revenue",
                ]
            ):
                return "sales_by_customer"

            # Customer profit
            if "profit" in text:

                if any(
                    word in text
                    for word in [
                        "highest",
                        "top",
                        "best",
                        "maximum",
                        "max",
                    ]
                ):
                    return "highest_profit_customer"

                if any(
                    word in text
                    for word in [
                        "lowest",
                        "least",
                        "minimum",
                        "min",
                        "worst",
                    ]
                ):
                    return "lowest_profit_customer"

                return "customers_by_profit"

            # Customer orders
            if "order" in text:
                return "top_customer_orders"

        # ============================================================
        # PRODUCT
        # ============================================================

        if "product" in text:

            if "profit" in text:

                if any(
                    word in text
                    for word in [
                        "highest",
                        "top",
                        "best",
                        "maximum",
                        "max",
                    ]
                ):
                    return "highest_profit_product"

                if any(
                    word in text
                    for word in [
                        "lowest",
                        "least",
                        "minimum",
                        "min",
                    ]
                ):
                    return "lowest_profit_product"

                return "profit_by_product"

            if any(
                phrase in text
                for phrase in [
                    "top products",
                    "best products",
                    "highest selling products",
                    "top selling products",
                    "best selling products",
                ]
            ):
                return "top_products"

            if any(
                word in text
                for word in [
                    "highest",
                    "top",
                    "best",
                    "maximum",
                    "max",
                ]
            ) and any(
                word in text
                for word in [
                    "sales",
                    "revenue",
                ]
            ):
                return "top_products"

            return "top_products"

        # ============================================================
        # YEARLY
        # ============================================================

        if any(
            word in text
            for word in [
                "year",
                "yearly",
                "annual",
                "annually",
            ]
        ):

            if "profit" in text:

                if any(
                    word in text
                    for word in [
                        "highest",
                        "top",
                        "best",
                        "maximum",
                        "max",
                    ]
                ):
                    return "highest_profit_year"

                if any(
                    word in text
                    for word in [
                        "lowest",
                        "least",
                        "minimum",
                        "min",
                        "worst",
                    ]
                ):
                    return "lowest_profit_year"

                return "yearly_profit"

            if any(
                word in text
                for word in [
                    "highest",
                    "top",
                    "best",
                    "maximum",
                    "max",
                ]
            ) and any(
                word in text
                for word in [
                    "sales",
                    "revenue",
                ]
            ):
                return "highest_revenue_year"

            if any(
                word in text
                for word in [
                    "lowest",
                    "least",
                    "minimum",
                    "min",
                    "worst",
                ]
            ) and any(
                word in text
                for word in [
                    "sales",
                    "revenue",
                ]
            ):
                return "lowest_revenue_year"

            return "yearly_revenue"

        # ============================================================
        # MONTHLY
        # ============================================================

        if any(
            word in text
            for word in [
                "month",
                "monthly",
            ]
        ):

            if "profit" in text:

                if any(
                    word in text
                    for word in [
                        "highest",
                        "top",
                        "best",
                        "maximum",
                        "max",
                    ]
                ):
                    return "highest_profit_month"

                if any(
                    word in text
                    for word in [
                        "lowest",
                        "least",
                        "minimum",
                        "min",
                        "worst",
                    ]
                ):
                    return "lowest_profit_month"

                return "monthly_profit"

            if any(
                word in text
                for word in [
                    "highest",
                    "top",
                    "best",
                    "maximum",
                    "max",
                ]
            ):
                return "highest_revenue_month"

            if any(
                word in text
                for word in [
                    "lowest",
                    "least",
                    "minimum",
                    "min",
                    "worst",
                ]
            ):
                return "lowest_revenue_month"

            if "order" in text:
                return "monthly_orders"

            return "monthly_revenue"

        # ============================================================
        # REGION + PROFIT
        # ============================================================

        if "region" in text and "profit" in text:

            if any(
                word in text
                for word in [
                    "highest",
                    "top",
                    "best",
                    "maximum",
                    "max",
                    "most",
                ]
            ):
                return "highest_profit_region"

            if any(
                word in text
                for word in [
                    "lowest",
                    "least",
                    "minimum",
                    "min",
                    "worst",
                ]
            ):
                return "lowest_profit_region"

            return "profit_by_region"

        # ============================================================
        # REGION + SALES
        # ============================================================

        if "region" in text and any(
            word in text
            for word in [
                "sales",
                "revenue",
            ]
        ):

            if any(
                word in text
                for word in [
                    "highest",
                    "top",
                    "best",
                    "maximum",
                    "max",
                    "most",
                ]
            ):
                return "highest_sales_region"

            if any(
                word in text
                for word in [
                    "lowest",
                    "least",
                    "minimum",
                    "min",
                    "worst",
                ]
            ):
                return "lowest_sales_region"

            return "sales_by_region"

        # ============================================================
        # REGION + ORDERS
        # ============================================================

        if "region" in text and "order" in text:

            if any(
                word in text
                for word in [
                    "highest",
                    "top",
                    "most",
                    "maximum",
                    "max",
                ]
            ):
                return "highest_orders_region"

            if any(
                word in text
                for word in [
                    "lowest",
                    "least",
                    "minimum",
                    "min",
                ]
            ):
                return "lowest_orders_region"

            return "orders_by_region"

        # ============================================================
        # REGION + CUSTOMER
        # ============================================================

        if "region" in text and "customer" in text:
            return "customers_by_region"

        # ============================================================
        # CATEGORY + PROFIT
        # ============================================================

        if "category" in text and "profit" in text:

            if any(
                word in text
                for word in [
                    "highest",
                    "top",
                    "best",
                    "maximum",
                    "max",
                    "most",
                ]
            ):
                return "highest_profit_category"

            if any(
                word in text
                for word in [
                    "lowest",
                    "least",
                    "minimum",
                    "min",
                    "worst",
                ]
            ):
                return "lowest_profit_category"

            return "profit_by_category"

        # ============================================================
        # CATEGORY + SALES
        # ============================================================

        if "category" in text and any(
            word in text
            for word in [
                "sales",
                "revenue",
            ]
        ):

            if any(
                word in text
                for word in [
                    "highest",
                    "top",
                    "best",
                    "maximum",
                    "max",
                    "most",
                ]
            ):
                return "highest_sales_category"

            if any(
                word in text
                for word in [
                    "lowest",
                    "least",
                    "minimum",
                    "min",
                    "worst",
                ]
            ):
                return "lowest_sales_category"

            return "sales_by_category"

        # ============================================================
        # CATEGORY + ORDERS
        # ============================================================

        if "category" in text and "order" in text:

            if any(
                word in text
                for word in [
                    "highest",
                    "top",
                    "most",
                    "maximum",
                    "max",
                ]
            ):
                return "highest_orders_category"

            if any(
                word in text
                for word in [
                    "lowest",
                    "least",
                    "minimum",
                    "min",
                ]
            ):
                return "lowest_orders_category"

            return "orders_by_category"

        # ============================================================
        # CATEGORY + QUANTITY
        # ============================================================

        if "category" in text and "quantity" in text:
            return "quantity_by_category"

        # ============================================================
        # SUBCATEGORY
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "sub category",
                "subcategory",
                "sub-category",
            ]
        ):

            if "profit" in text:
                if any(
                    word in text
                    for word in [
                        "highest",
                        "top",
                        "best",
                        "maximum",
                        "max",
                    ]
                ):
                    return "highest_profit_subcategory"

                if any(
                    word in text
                    for word in [
                        "lowest",
                        "least",
                        "minimum",
                        "min",
                    ]
                ):
                    return "lowest_profit_subcategory"

                return "profit_by_subcategory"

            if any(
                word in text
                for word in [
                    "highest",
                    "top",
                    "best",
                    "maximum",
                    "max",
                ]
            ):
                return "highest_sales_subcategory"

            if any(
                word in text
                for word in [
                    "lowest",
                    "least",
                    "minimum",
                    "min",
                ]
            ):
                return "lowest_sales_subcategory"

            return "sales_by_subcategory"

        # ============================================================
        # DISCOUNT
        # ============================================================

        if "discount" in text:

            return "average_discount"

        # ============================================================
        # PROFIT MARGIN
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "profit margin",
                "margin percentage",
                "profit percentage",
            ]
        ):
            return "profit_margin"

        # ============================================================
        # AVERAGE ORDER VALUE
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "average order value",
                "average revenue per order",
                "average sales per order",
            ]
        ):
            return "average_order_value"

        # ============================================================
        # AVERAGE PROFIT PER ORDER
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "average profit per order",
                "profit per order",
            ]
        ):
            return "average_profit_per_order"

        # ============================================================
        # QUANTITY
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "quantity sold",
                "total quantity",
                "units sold",
                "items sold",
            ]
        ):
            return "total_quantity"

        # ============================================================
        # ORDERS
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "total orders",
                "number of orders",
                "how many orders",
                "order count",
            ]
        ):
            return "total_orders"

        # ============================================================
        # CUSTOMERS
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "total customers",
                "number of customers",
                "customer count",
                "how many customers",
            ]
        ):
            return "total_customers"

        # ============================================================
        # TOTAL PROFIT
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "total profit",
                "overall profit",
                "profit total",
            ]
        ):
            return "total_profit"

        # ============================================================
        # TOTAL SALES / REVENUE
        # ============================================================

        if any(
            phrase in text
            for phrase in [
                "total sales",
                "total revenue",
                "overall sales",
                "overall revenue",
                "sales total",
            ]
        ):
            return "total_revenue"

        # ============================================================
        # SIMPLE SALES / REVENUE
        # ============================================================

        if text in {
            "sales",
            "revenue",
            "total",
            "get sales",
            "get revenue",
            "show sales",
            "show revenue",
        }:
            return "total_revenue"

        # ============================================================
        # SIMPLE PROFIT
        # ============================================================

        if text in {
            "profit",
            "get profit",
            "show profit",
        }:
            return "total_profit"

        # ============================================================
        # DEFAULT
        # ============================================================

        return "total_revenue"


query_agent = QueryAgent()