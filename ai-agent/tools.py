import httpx

from config import BACKEND_URL, REQUEST_TIMEOUT


async def backend_get(endpoint: str):
    """
    Send GET request to the MetricMind backend.
    """

    url = f"{BACKEND_URL.rstrip('/')}/{endpoint.lstrip('/')}"

    async with httpx.AsyncClient(
        timeout=REQUEST_TIMEOUT
    ) as client:

        response = await client.get(url)

        response.raise_for_status()

        return response.json()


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


async def get_regions():
    return await backend_get(
        "/analytics/regions"
    )


async def get_categories():
    return await backend_get(
        "/analytics/categories"
    )


async def get_summary():
    return await backend_get(
        "/analytics/summary"
    )

async def get_monthly_revenue():
    return await backend_get(
        "/analytics/monthly-revenue"
    )

TOOLS = {
    "sales": get_sales,
    "profit": get_profit,
    "orders": get_orders,
    "regions": get_regions,
    "categories": get_categories,
    "summary": get_summary,
     "monthly_revenue": get_monthly_revenue,
}


async def execute_tool(tool_name: str):

    if tool_name not in TOOLS:
        raise ValueError(
            f"Unknown analytics tool: {tool_name}"
        )

    return await TOOLS[tool_name]()