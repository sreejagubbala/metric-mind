import httpx

from config import (
    BACKEND_URL,
    REQUEST_TIMEOUT
)


async def backend_get(endpoint: str):

    url = (
        f"{BACKEND_URL.rstrip('/')}/"
        f"{endpoint.lstrip('/')}"
    )

    async with httpx.AsyncClient(
        timeout=REQUEST_TIMEOUT
    ) as client:

        response = await client.get(url)

        response.raise_for_status()

        return response.json()


# ============================================================
# BASIC
# ============================================================

async def get_sales():
    return await backend_get(
        "/analytics/sales"
    )


async def get_profit():
    return await backend_get(
        "/analytics/profit"
    )


async def get_orders():
    return await backend_get(
        "/analytics/orders"
    )


async def get_summary():
    return await backend_get(
        "/analytics/summary"
    )


# ============================================================
# REGION
# ============================================================

async def get_regions():
    return await backend_get(
        "/analytics/regions"
    )


async def get_region_profit():
    return await backend_get(
        "/analytics/region-profit"
    )


async def get_region_orders():
    return await backend_get(
        "/analytics/region-orders"
    )


# ============================================================
# CATEGORY
# ============================================================

async def get_categories():
    return await backend_get(
        "/analytics/categories"
    )


async def get_category_profit():
    return await backend_get(
        "/analytics/category-profit"
    )


async def get_category_orders():
    return await backend_get(
        "/analytics/category-orders"
    )


# ============================================================
# MONTHLY
# ============================================================

async def get_monthly_revenue():
    return await backend_get(
        "/analytics/monthly-revenue"
    )


async def get_monthly_sales():
    return await backend_get(
        "/analytics/monthly-sales"
    )


# ============================================================
# DISTRIBUTION
# ============================================================

async def get_sales_distribution():
    return await backend_get(
        "/analytics/sales-distribution"
    )


# ============================================================
# SCATTER
# ============================================================

async def get_sales_vs_profit():
    return await backend_get(
        "/analytics/sales-vs-profit"
    )


async def get_discount_vs_profit():
    return await backend_get(
        "/analytics/discount-vs-profit"
    )


async def get_quantity_vs_sales():
    return await backend_get(
        "/analytics/quantity-vs-sales"
    )


# ============================================================
# TOOL MAP
# ============================================================

TOOLS = {

    "sales": get_sales,
    "profit": get_profit,
    "orders": get_orders,
    "summary": get_summary,

    "regions": get_regions,
    "region_profit": get_region_profit,
    "region_orders": get_region_orders,

    "categories": get_categories,
    "category_profit": get_category_profit,
    "category_orders": get_category_orders,

    "monthly_revenue": get_monthly_revenue,
    "monthly_sales": get_monthly_sales,

    "sales_distribution": get_sales_distribution,

    "sales_vs_profit": get_sales_vs_profit,
    "discount_vs_profit": get_discount_vs_profit,
    "quantity_vs_sales": get_quantity_vs_sales,
}


async def execute_tool(
    tool_name: str
):

    if tool_name not in TOOLS:

        raise ValueError(
            f"Unknown analytics tool: "
            f"{tool_name}"
        )

    return await TOOLS[tool_name]()