import os
import json
from typing import Any, Dict, List, Optional

import requests


class SemanticClient:
    """
    Client for querying the Cube semantic layer.

    Cube is expected to be running at:
        http://localhost:4000
    """

    def __init__(self, base_url: Optional[str] = None):

        self.base_url = (
            base_url
            or os.getenv("SEMANTIC_LAYER_URL")
            or "http://localhost:4000"
        ).rstrip("/")

        self.load_url = (
            f"{self.base_url}/cubejs-api/v1/load"
        )

        self.headers = {
            "Content-Type": "application/json"
        }

    # ============================================================
    # CORE QUERY
    # ============================================================

    def query(
        self,
        measures: Optional[List[str]] = None,
        dimensions: Optional[List[str]] = None,
        time_dimension: Optional[str] = None,
        granularity: Optional[str] = None,
        limit: Optional[int] = None,
        order: Optional[List[List[str]]] = None,
        filters: Optional[List[Dict[str, Any]]] = None,
    ) -> List[Dict[str, Any]]:

        query: Dict[str, Any] = {
            "measures": measures or [],
            "dimensions": dimensions or [],
        }

        # --------------------------------------------------------
        # TIME DIMENSION
        # --------------------------------------------------------

        if time_dimension:

            time_query = {
                "dimension": time_dimension
            }

            if granularity:
                time_query["granularity"] = granularity

            query["timeDimensions"] = [
                time_query
            ]

        # --------------------------------------------------------
        # LIMIT
        # --------------------------------------------------------

        if limit is not None:
            query["limit"] = limit

        # --------------------------------------------------------
        # ORDER
        # --------------------------------------------------------

        if order:
            query["order"] = order

        # --------------------------------------------------------
        # FILTERS
        # --------------------------------------------------------

        if filters:
            query["filters"] = filters

        # --------------------------------------------------------
        # SEND REQUEST
        # --------------------------------------------------------

        try:

            response = requests.get(
                self.load_url,
                params={
                    "query": self._encode_query(query)
                },
                headers=self.headers,
                timeout=30,
            )

            response.raise_for_status()

            result = response.json()

            return result.get(
                "data",
                []
            )

        except requests.exceptions.RequestException as exc:

            print(
                f"Semantic Layer Error: {exc}"
            )

            return []

        except Exception as exc:

            print(
                f"Semantic Client Error: {exc}"
            )

            return []

    # ============================================================
    # ENCODE QUERY
    # ============================================================

    @staticmethod
    def _encode_query(
        query: Dict[str, Any]
    ) -> str:

        return json.dumps(query)

    # ============================================================
    # BASIC METRICS
    # ============================================================

    def total_revenue(self):

        return self.query(
            measures=[
                "sales.revenue"
            ]
        )

    def total_profit(self):

        return self.query(
            measures=[
                "sales.profit"
            ]
        )

    def total_orders(self):

        return self.query(
            measures=[
                "sales.orders"
            ]
        )

    def total_customers(self):

        return self.query(
            measures=[
                "sales.customers"
            ]
        )

    def total_quantity(self):

        return self.query(
            measures=[
                "sales.quantity_sold"
            ]
        )

    def average_discount(self):

        return self.query(
            measures=[
                "sales.average_discount"
            ]
        )

    def profit_margin(self):

        return self.query(
            measures=[
                "sales.profit_margin"
            ]
        )

    def average_order_value(self):

        return self.query(
            measures=[
                "sales.average_order_value"
            ]
        )

    def average_profit_per_order(self):

        return self.query(
            measures=[
                "sales.average_profit_per_order"
            ]
        )

    # ============================================================
    # REGION
    # ============================================================

    def sales_by_region(self):

        return self.query(
            measures=[
                "sales.revenue"
            ],
            dimensions=[
                "sales.region"
            ],
            order=[
                [
                    "sales.revenue",
                    "desc"
                ]
            ]
        )

    def profit_by_region(self):

        return self.query(
            measures=[
                "sales.profit"
            ],
            dimensions=[
                "sales.region"
            ],
            order=[
                [
                    "sales.profit",
                    "desc"
                ]
            ]
        )

    def orders_by_region(self):

        return self.query(
            measures=[
                "sales.orders"
            ],
            dimensions=[
                "sales.region"
            ],
            order=[
                [
                    "sales.orders",
                    "desc"
                ]
            ]
        )

    def customers_by_region(self):

        return self.query(
            measures=[
                "sales.customers"
            ],
            dimensions=[
                "sales.region"
            ],
            order=[
                [
                    "sales.customers",
                    "desc"
                ]
            ]
        )

    def quantity_by_region(self):

        return self.query(
            measures=[
                "sales.quantity_sold"
            ],
            dimensions=[
                "sales.region"
            ],
            order=[
                [
                    "sales.quantity_sold",
                    "desc"
                ]
            ]
        )

    # ============================================================
    # CATEGORY
    # ============================================================

    def sales_by_category(self):

        return self.query(
            measures=[
                "sales.revenue"
            ],
            dimensions=[
                "sales.category"
            ],
            order=[
                [
                    "sales.revenue",
                    "desc"
                ]
            ]
        )

    def profit_by_category(self):

        return self.query(
            measures=[
                "sales.profit"
            ],
            dimensions=[
                "sales.category"
            ],
            order=[
                [
                    "sales.profit",
                    "desc"
                ]
            ]
        )

    def orders_by_category(self):

        return self.query(
            measures=[
                "sales.orders"
            ],
            dimensions=[
                "sales.category"
            ],
            order=[
                [
                    "sales.orders",
                    "desc"
                ]
            ]
        )

    def quantity_by_category(self):

        return self.query(
            measures=[
                "sales.quantity_sold"
            ],
            dimensions=[
                "sales.category"
            ],
            order=[
                [
                    "sales.quantity_sold",
                    "desc"
                ]
            ]
        )

    # ============================================================
    # SUB-CATEGORY
    # ============================================================

    def sales_by_subcategory(self):

        return self.query(
            measures=[
                "sales.revenue"
            ],
            dimensions=[
                "sales.sub_category"
            ],
            order=[
                [
                    "sales.revenue",
                    "desc"
                ]
            ]
        )

    def profit_by_subcategory(self):

        return self.query(
            measures=[
                "sales.profit"
            ],
            dimensions=[
                "sales.sub_category"
            ],
            order=[
                [
                    "sales.profit",
                    "desc"
                ]
            ]
        )

    # ============================================================
    # CUSTOMER
    # ============================================================

    def sales_by_customer(
        self,
        limit: Optional[int] = None
    ):

        return self.query(
            measures=[
                "sales.revenue"
            ],
            dimensions=[
                "sales.customer_id"
            ],
            order=[
                [
                    "sales.revenue",
                    "desc"
                ]
            ],
            limit=limit
        )

    def profit_by_customer(
        self,
        limit: Optional[int] = None
    ):

        return self.query(
            measures=[
                "sales.profit"
            ],
            dimensions=[
                "sales.customer_id"
            ],
            order=[
                [
                    "sales.profit",
                    "desc"
                ]
            ],
            limit=limit
        )

    def orders_by_customer(
        self,
        limit: Optional[int] = None
    ):

        return self.query(
            measures=[
                "sales.orders"
            ],
            dimensions=[
                "sales.customer_id"
            ],
            order=[
                [
                    "sales.orders",
                    "desc"
                ]
            ],
            limit=limit
        )

    def quantity_by_customer(
        self,
        limit: Optional[int] = None
    ):

        return self.query(
            measures=[
                "sales.quantity_sold"
            ],
            dimensions=[
                "sales.customer_id"
            ],
            order=[
                [
                    "sales.quantity_sold",
                    "desc"
                ]
            ],
            limit=limit
        )

    # ============================================================
    # MONTHLY
    # ============================================================

    def monthly_revenue(self):

        return self.query(
            measures=[
                "sales.revenue"
            ],
            time_dimension="sales.order_date",
            granularity="month",
            order=[
                [
                    "sales.order_date",
                    "asc"
                ]
            ]
        )

    def monthly_profit(self):

        return self.query(
            measures=[
                "sales.profit"
            ],
            time_dimension="sales.order_date",
            granularity="month",
            order=[
                [
                    "sales.order_date",
                    "asc"
                ]
            ]
        )

    def monthly_orders(self):

        return self.query(
            measures=[
                "sales.orders"
            ],
            time_dimension="sales.order_date",
            granularity="month",
            order=[
                [
                    "sales.order_date",
                    "asc"
                ]
            ]
        )

    def monthly_quantity(self):

        return self.query(
            measures=[
                "sales.quantity_sold"
            ],
            time_dimension="sales.order_date",
            granularity="month",
            order=[
                [
                    "sales.order_date",
                    "asc"
                ]
            ]
        )

    # ============================================================
    # YEARLY
    # ============================================================

    def yearly_revenue(self):

        return self.query(
            measures=[
                "sales.revenue"
            ],
            time_dimension="sales.order_date",
            granularity="year",
            order=[
                [
                    "sales.order_date",
                    "asc"
                ]
            ]
        )

    def yearly_profit(self):

        return self.query(
            measures=[
                "sales.profit"
            ],
            time_dimension="sales.order_date",
            granularity="year",
            order=[
                [
                    "sales.order_date",
                    "asc"
                ]
            ]
        )

    def yearly_orders(self):

        return self.query(
            measures=[
                "sales.orders"
            ],
            time_dimension="sales.order_date",
            granularity="year",
            order=[
                [
                    "sales.order_date",
                    "asc"
                ]
            ]
        )

    # ============================================================
    # PRODUCTS
    # ============================================================

    def sales_by_product(
        self,
        limit: int = 10
    ):

        return self.query(
            measures=[
                "sales.revenue"
            ],
            dimensions=[
                "sales.product_id"
            ],
            order=[
                [
                    "sales.revenue",
                    "desc"
                ]
            ],
            limit=limit
        )

    def profit_by_product(
        self,
        limit: int = 10
    ):

        return self.query(
            measures=[
                "sales.profit"
            ],
            dimensions=[
                "sales.product_id"
            ],
            order=[
                [
                    "sales.profit",
                    "desc"
                ]
            ],
            limit=limit
        )

    # ============================================================
    # FLEXIBLE DIMENSION QUERIES
    # ============================================================

    def revenue_by_dimension(
        self,
        dimension: str
    ):

        return self.query(
            measures=[
                "sales.revenue"
            ],
            dimensions=[
                f"sales.{dimension}"
            ],
            order=[
                [
                    "sales.revenue",
                    "desc"
                ]
            ]
        )

    def profit_by_dimension(
        self,
        dimension: str
    ):

        return self.query(
            measures=[
                "sales.profit"
            ],
            dimensions=[
                f"sales.{dimension}"
            ],
            order=[
                [
                    "sales.profit",
                    "desc"
                ]
            ]
        )


# ============================================================
# GLOBAL INSTANCE
# ============================================================

semantic_client = SemanticClient()