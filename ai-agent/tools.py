from semantic_client import semantic_client


# ============================================================
# BASIC
# ============================================================

async def get_sales():
    """
    Total sales revenue from Cube.
    """

    result = await semantic_client.total_sales()

    return result.get("data", [])


async def get_profit():
    """
    Total profit from Cube.
    """

    result = await semantic_client.total_profit()

    return result.get("data", [])


async def get_orders():
    """
    Total unique orders from Cube.
    """

    result = await semantic_client.total_orders()

    return result.get("data", [])


async def get_summary():
    """
    Overall business summary from Cube.
    """

    sales = await semantic_client.total_sales()
    profit = await semantic_client.total_profit()
    orders = await semantic_client.total_orders()
    customers = await semantic_client.total_customers()

    return {
        "sales": sales.get("data", []),
        "profit": profit.get("data", []),
        "orders": orders.get("data", []),
        "customers": customers.get("data", []),
    }


# ============================================================
# REGION
# ============================================================

async def get_regions():
    """
    Revenue and profit by region.
    """

    result = await semantic_client.sales_by_region()

    return result.get("data", [])


async def get_region_profit():
    """
    Profit by region.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.profit",
        ],
        dimensions=[
            "sales.region",
        ],
    )

    return result.get("data", [])


async def get_region_orders():
    """
    Orders by region.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.orders",
        ],
        dimensions=[
            "sales.region",
        ],
    )

    return result.get("data", [])


# ============================================================
# CATEGORY
# ============================================================

async def get_categories():
    """
    Revenue and profit by category.
    """

    result = await semantic_client.sales_by_category()

    return result.get("data", [])


async def get_category_profit():
    """
    Profit by category.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.profit",
        ],
        dimensions=[
            "sales.category",
        ],
    )

    return result.get("data", [])


async def get_category_orders():
    """
    Orders by category.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.orders",
        ],
        dimensions=[
            "sales.category",
        ],
    )

    return result.get("data", [])


# ============================================================
# MONTHLY
# ============================================================

async def get_monthly_profit():

    result = await semantic_client.monthly_profit()

    return result.get("data", [])

async def get_monthly_revenue():
    """
    Monthly revenue from Cube.
    """

    result = await semantic_client.monthly_revenue()

    return result.get("data", [])


async def get_monthly_sales():
    """
    Monthly sales.

    Sales revenue is represented by the Cube
    sales.revenue measure.
    """

    result = await semantic_client.monthly_revenue()

    return result.get("data", [])


# ============================================================
# DISTRIBUTION
# ============================================================

async def get_sales_distribution():
    """
    Sales distribution by category.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.revenue",
        ],
        dimensions=[
            "sales.category",
        ],
    )

    return result.get("data", [])


# ============================================================
# SCATTER
# ============================================================

async def get_sales_vs_profit():
    """
    Sales vs profit data.

    Uses region as the grouping dimension so
    the frontend can visualize the relationship.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.revenue",
            "sales.profit",
        ],
        dimensions=[
            "sales.region",
        ],
    )

    return result.get("data", [])


async def get_discount_vs_profit():
    """
    Discount vs profit data.

    Uses discount as the dimension and profit
    as the measure.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.profit",
        ],
        dimensions=[
            "sales.discount",
        ],
    )

    return result.get("data", [])


async def get_quantity_vs_sales():
    """
    Quantity vs sales data.

    Uses quantity as the dimension and revenue
    as the measure.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.revenue",
        ],
        dimensions=[
            "sales.quantity",
        ],
    )

    return result.get("data", [])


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

    "monthly_profit": get_monthly_profit,
    "monthly_revenue": get_monthly_revenue,
    "monthly_sales": get_monthly_sales,

    "sales_distribution": get_sales_distribution,

    "sales_vs_profit": get_sales_vs_profit,
    "discount_vs_profit": get_discount_vs_profit,
    "quantity_vs_sales": get_quantity_vs_sales,
}


# ============================================================
# EXECUTE TOOL
# ============================================================

async def execute_tool(
    tool_name: str,
    question: str | None = None,
):
    """
    Execute the selected analytics tool.

    `question` is accepted for compatibility with
    ReasoningAgent, although the current Cube
    queries are selected by the classified tool.
    """

    if tool_name not in TOOLS:

        raise ValueError(
            f"Unknown analytics tool: {tool_name}"
        )

    return await TOOLS[tool_name]()
