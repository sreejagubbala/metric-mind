import os
from typing import Any, Dict, List, Optional

import requests


# ============================================================
# CUBE CONFIGURATION
# ============================================================

CUBE_API_URL = os.getenv(
    "CUBE_API_URL",
    "http://localhost:4000/cubejs-api/v1/load",
)


# ============================================================
# CORE CUBE QUERY FUNCTION
# ============================================================

def query_cube(
    measures: Optional[List[str]] = None,
    dimensions: Optional[List[str]] = None,
    time_dimensions: Optional[List[Dict[str, Any]]] = None,
    filters: Optional[List[Dict[str, Any]]] = None,
    limit: int = 10000,
) -> Dict[str, Any]:
    """
    Send an analytical query to Cube Semantic Layer.
    """

    query = {
        "measures": measures or [],
        "dimensions": dimensions or [],
        "timeDimensions": time_dimensions or [],
        "filters": filters or [],
        "limit": limit,
    }

    try:
        response = requests.get(
            CUBE_API_URL,
            params={"query": __import__("json").dumps(query)},
            timeout=30,
        )

        response.raise_for_status()

        result = response.json()

        return result

    except requests.exceptions.RequestException as exc:
        raise RuntimeError(
            f"Cube API request failed: {exc}"
        ) from exc


# ============================================================
# SALES BY REGION
# ============================================================

def get_sales_by_region() -> List[Dict[str, Any]]:
    """
    Get revenue and profit grouped by region.
    """

    result = query_cube(
        measures=[
            "sales.revenue",
            "sales.profit",
        ],
        dimensions=[
            "sales.region",
        ],
    )

    return result.get("data", [])


# ============================================================
# SALES BY CATEGORY
# ============================================================

def get_sales_by_category() -> List[Dict[str, Any]]:
    """
    Get revenue and profit grouped by category.
    """

    result = query_cube(
        measures=[
            "sales.revenue",
            "sales.profit",
        ],
        dimensions=[
            "sales.category",
        ],
    )

    return result.get("data", [])


# ============================================================
# SALES BY SUB-CATEGORY
# ============================================================

def get_sales_by_sub_category() -> List[Dict[str, Any]]:
    """
    Get revenue and profit grouped by sub-category.
    """

    result = query_cube(
        measures=[
            "sales.revenue",
            "sales.profit",
        ],
        dimensions=[
            "sales.sub_category",
        ],
    )

    return result.get("data", [])


# ============================================================
# MONTHLY REVENUE
# ============================================================

def get_monthly_revenue() -> List[Dict[str, Any]]:
    """
    Get monthly sales revenue.
    """

    result = query_cube(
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

    return result.get("data", [])


# ============================================================
# MONTHLY PROFIT
# ============================================================

def get_monthly_profit() -> List[Dict[str, Any]]:
    """
    Get monthly profit.
    """

    result = query_cube(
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

    return result.get("data", [])


# ============================================================
# TOTAL SALES
# ============================================================

def get_total_sales() -> List[Dict[str, Any]]:
    """
    Get total sales revenue.
    """

    result = query_cube(
        measures=[
            "sales.revenue",
        ],
    )

    return result.get("data", [])


# ============================================================
# TOTAL PROFIT
# ============================================================

def get_total_profit() -> List[Dict[str, Any]]:
    """
    Get total profit.
    """

    result = query_cube(
        measures=[
            "sales.profit",
        ],
    )

    return result.get("data", [])


# ============================================================
# TOTAL ORDERS
# ============================================================

def get_total_orders() -> List[Dict[str, Any]]:
    """
    Get total unique orders.
    """

    result = query_cube(
        measures=[
            "sales.orders",
        ],
    )

    return result.get("data", [])


# ============================================================
# TOTAL CUSTOMERS
# ============================================================

def get_total_customers() -> List[Dict[str, Any]]:
    """
    Get total unique customers.
    """

    result = query_cube(
        measures=[
            "sales.customers",
        ],
    )

    return result.get("data", [])


# ============================================================
# QUANTITY SOLD
# ============================================================

def get_quantity_sold() -> List[Dict[str, Any]]:
    """
    Get total quantity sold.
    """

    result = query_cube(
        measures=[
            "sales.quantity_sold",
        ],
    )

    return result.get("data", [])


# ============================================================
# AVERAGE DISCOUNT
# ============================================================

def get_average_discount() -> List[Dict[str, Any]]:
    """
    Get average discount.
    """

    result = query_cube(
        measures=[
            "sales.average_discount",
        ],
    )

    return result.get("data", [])


# ============================================================
# PROFIT MARGIN
# ============================================================

def get_profit_margin() -> List[Dict[str, Any]]:
    """
    Get profit margin.
    """

    result = query_cube(
        measures=[
            "sales.profit_margin",
        ],
    )

    return result.get("data", [])
