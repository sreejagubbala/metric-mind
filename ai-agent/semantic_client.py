import json
from typing import Any, Dict, List, Optional

import httpx

from config import (
    SEMANTIC_LAYER_URL,
    SEMANTIC_LAYER_TOKEN,
    REQUEST_TIMEOUT,
)


class SemanticClient:
    """
    Client for communicating with the Cube Semantic Layer.
    """

    def __init__(self):

        self.base_url = SEMANTIC_LAYER_URL.rstrip("/")

        self.load_url = (
            f"{self.base_url}/cubejs-api/v1/load"
        )

        self.meta_url = (
            f"{self.base_url}/cubejs-api/v1/meta"
        )

        self.headers = {}

        if SEMANTIC_LAYER_TOKEN:

            self.headers = {
                "Authorization": (
                    f"Bearer {SEMANTIC_LAYER_TOKEN}"
                ),
                "Content-Type": "application/json",
            }

    # ========================================================
    # HEALTH CHECK
    # ========================================================

    async def health(self):

        try:

            async with httpx.AsyncClient(
                timeout=REQUEST_TIMEOUT,
                headers=self.headers,
            ) as client:

                response = await client.get(
                    self.meta_url
                )

                return {
                    "status_code": response.status_code,
                    "available": response.is_success,
                }

        except Exception as exc:

            return {
                "available": False,
                "error": str(exc),
            }

    # ========================================================
    # CUBE METADATA
    # ========================================================

    async def metadata(self):

        try:

            async with httpx.AsyncClient(
                timeout=REQUEST_TIMEOUT,
                headers=self.headers,
            ) as client:

                response = await client.get(
                    self.meta_url
                )

                response.raise_for_status()

                return response.json()

        except Exception as exc:

            return {
                "available": False,
                "error": str(exc),
            }

    # ========================================================
    # CUBE QUERY
    # ========================================================

    async def query_cube(
        self,
        measures: Optional[List[str]] = None,
        dimensions: Optional[List[str]] = None,
        time_dimensions: Optional[
            List[Dict[str, Any]]
        ] = None,
        filters: Optional[
            List[Dict[str, Any]]
        ] = None,
        limit: int = 10000,
    ):

        query = {
            "measures": measures or [],
            "dimensions": dimensions or [],
            "timeDimensions": time_dimensions or [],
            "filters": filters or [],
            "limit": limit,
        }

        try:

            async with httpx.AsyncClient(
                timeout=REQUEST_TIMEOUT,
                headers=self.headers,
            ) as client:

                response = await client.get(
                    self.load_url,
                    params={
                        "query": json.dumps(query)
                    },
                )

                response.raise_for_status()

                result = response.json()

                return {
                    "available": True,
                    "query": query,
                    "data": result.get(
                        "data",
                        [],
                    ),
                }

        except Exception as exc:

            return {
                "available": False,
                "error": str(exc),
                "query": query,
                "data": [],
            }

    # ========================================================
    # SALES BY REGION
    # ========================================================

    async def sales_by_region(self):

        return await self.query_cube(
            measures=[
                "sales.revenue",
                "sales.profit",
            ],
            dimensions=[
                "sales.region",
            ],
        )

    # ========================================================
    # SALES BY CATEGORY
    # ========================================================

    async def sales_by_category(self):

        return await self.query_cube(
            measures=[
                "sales.revenue",
                "sales.profit",
            ],
            dimensions=[
                "sales.category",
            ],
        )

    # ========================================================
    # SALES BY SUB-CATEGORY
    # ========================================================

    async def sales_by_sub_category(self):

        return await self.query_cube(
            measures=[
                "sales.revenue",
                "sales.profit",
            ],
            dimensions=[
                "sales.sub_category",
            ],
        )

    # ========================================================
    # MONTHLY REVENUE
    # ========================================================

    async def monthly_revenue(self):

        return await self.query_cube(
            measures=[
                "sales.revenue",
            ],
            time_dimensions=[
                {
                    "dimension": "sales.order_date",
                    "granularity": "month",
                }
            ],
        )

    # ========================================================
    # MONTHLY PROFIT
    # ========================================================

    async def monthly_profit(self):

        return await self.query_cube(
            measures=[
                "sales.profit",
            ],
            time_dimensions=[
                {
                    "dimension": "sales.order_date",
                    "granularity": "month",
                }
            ],
        )

    # ========================================================
    # TOTAL SALES
    # ========================================================

    async def total_sales(self):

        return await self.query_cube(
            measures=[
                "sales.revenue",
            ],
        )

    # ========================================================
    # TOTAL PROFIT
    # ========================================================

    async def total_profit(self):

        return await self.query_cube(
            measures=[
                "sales.profit",
            ],
        )

    # ========================================================
    # TOTAL ORDERS
    # ========================================================

    async def total_orders(self):

        return await self.query_cube(
            measures=[
                "sales.orders",
            ],
        )

    # ========================================================
    # TOTAL CUSTOMERS
    # ========================================================

    async def total_customers(self):

        return await self.query_cube(
            measures=[
                "sales.customers",
            ],
        )


semantic_client = SemanticClient()
