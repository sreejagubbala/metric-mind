from semantic_client import semantic_client


# ============================================================
# HELPER FUNCTIONS
# ============================================================

def _number(value):
    """
    Safely convert Cube values to float.

    Cube may return numeric values as strings, for example:
        "725457.8245"
    """

    try:
        return float(value)
    except (TypeError, ValueError):
        return 0.0


def _highest(data, key):
    """
    Return the row with the highest numeric value.
    """

    if not data:
        return []

    return [
        max(
            data,
            key=lambda row: _number(row.get(key))
        )
    ]


def _lowest(data, key):
    """
    Return the row with the lowest numeric value.
    """

    if not data:
        return []

    return [
        min(
            data,
            key=lambda row: _number(row.get(key))
        )
    ]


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


async def get_customers():
    """
    Total unique customers from Cube.
    """

    result = await semantic_client.total_customers()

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
# REGION RANKING
# ============================================================

async def get_highest_sales_region():
    """
    Region with the highest sales revenue.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.revenue",
        ],
        dimensions=[
            "sales.region",
        ],
    )

    data = result.get("data", [])

    return _highest(
        data,
        "sales.revenue",
    )


async def get_lowest_sales_region():
    """
    Region with the lowest sales revenue.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.revenue",
        ],
        dimensions=[
            "sales.region",
        ],
    )

    data = result.get("data", [])

    return _lowest(
        data,
        "sales.revenue",
    )


async def get_highest_profit_region():
    """
    Region with the highest profit.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.profit",
        ],
        dimensions=[
            "sales.region",
        ],
    )

    data = result.get("data", [])

    return _highest(
        data,
        "sales.profit",
    )


async def get_lowest_profit_region():
    """
    Region with the lowest profit.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.profit",
        ],
        dimensions=[
            "sales.region",
        ],
    )

    data = result.get("data", [])

    return _lowest(
        data,
        "sales.profit",
    )


async def get_highest_orders_region():
    """
    Region with the highest number of orders.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.orders",
        ],
        dimensions=[
            "sales.region",
        ],
    )

    data = result.get("data", [])

    return _highest(
        data,
        "sales.orders",
    )


async def get_lowest_orders_region():
    """
    Region with the lowest number of orders.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.orders",
        ],
        dimensions=[
            "sales.region",
        ],
    )

    data = result.get("data", [])

    return _lowest(
        data,
        "sales.orders",
    )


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
# CATEGORY RANKING
# ============================================================

async def get_highest_sales_category():
    """
    Category with the highest sales revenue.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.revenue",
        ],
        dimensions=[
            "sales.category",
        ],
    )

    data = result.get("data", [])

    return _highest(
        data,
        "sales.revenue",
    )


async def get_lowest_sales_category():
    """
    Category with the lowest sales revenue.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.revenue",
        ],
        dimensions=[
            "sales.category",
        ],
    )

    data = result.get("data", [])

    return _lowest(
        data,
        "sales.revenue",
    )


async def get_highest_profit_category():
    """
    Category with the highest profit.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.profit",
        ],
        dimensions=[
            "sales.category",
        ],
    )

    data = result.get("data", [])

    return _highest(
        data,
        "sales.profit",
    )


async def get_lowest_profit_category():
    """
    Category with the lowest profit.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.profit",
        ],
        dimensions=[
            "sales.category",
        ],
    )

    data = result.get("data", [])

    return _lowest(
        data,
        "sales.profit",
    )


async def get_highest_orders_category():
    """
    Category with the highest number of orders.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.orders",
        ],
        dimensions=[
            "sales.category",
        ],
    )

    data = result.get("data", [])

    return _highest(
        data,
        "sales.orders",
    )


async def get_lowest_orders_category():
    """
    Category with the lowest number of orders.
    """

    result = await semantic_client.query_cube(
        measures=[
            "sales.orders",
        ],
        dimensions=[
            "sales.category",
        ],
    )

    data = result.get("data", [])

    return _lowest(
        data,
        "sales.orders",
    )


# ============================================================
# MONTHLY
# ============================================================

async def get_monthly_profit():
    """
    Monthly profit from Cube.
    """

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

    Sales revenue is represented by:
        sales.revenue
    """

    result = await semantic_client.monthly_revenue()

    return result.get("data", [])


# ============================================================
# MONTHLY RANKING
# ============================================================

async def get_highest_sales_month():
    """
    Month with the highest sales revenue.
    """

    result = await semantic_client.monthly_revenue()

    data = result.get("data", [])

    return _highest(
        data,
        "sales.revenue",
    )


async def get_lowest_sales_month():
    """
    Month with the lowest sales revenue.
    """

    result = await semantic_client.monthly_revenue()

    data = result.get("data", [])

    return _lowest(
        data,
        "sales.revenue",
    )


async def get_highest_revenue_month():
    """
    Month with the highest revenue.
    """

    result = await semantic_client.monthly_revenue()

    data = result.get("data", [])

    return _highest(
        data,
        "sales.revenue",
    )


async def get_lowest_revenue_month():
    """
    Month with the lowest revenue.
    """

    result = await semantic_client.monthly_revenue()

    data = result.get("data", [])

    return _lowest(
        data,
        "sales.revenue",
    )


async def get_highest_profit_month():
    """
    Month with the highest profit.
    """

    result = await semantic_client.monthly_profit()

    data = result.get("data", [])

    return _highest(
        data,
        "sales.profit",
    )


async def get_lowest_profit_month():
    """
    Month with the lowest profit.
    """

    result = await semantic_client.monthly_profit()

    data = result.get("data", [])

    return _lowest(
        data,
        "sales.profit",
    )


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

    Uses region as the grouping dimension.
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

    # -------------------------
    # BASIC
    # -------------------------

    "sales": get_sales,
    "profit": get_profit,
    "orders": get_orders,
    "customers": get_customers,
    "summary": get_summary,

    # -------------------------
    # REGION
    # -------------------------

    "regions": get_regions,
    "region_profit": get_region_profit,
    "region_orders": get_region_orders,

    # Region ranking
    "highest_sales_region": get_highest_sales_region,
    "lowest_sales_region": get_lowest_sales_region,

    "highest_profit_region": get_highest_profit_region,
    "lowest_profit_region": get_lowest_profit_region,

    "highest_orders_region": get_highest_orders_region,
    "lowest_orders_region": get_lowest_orders_region,

    # -------------------------
    # CATEGORY
    # -------------------------

    "categories": get_categories,
    "category_profit": get_category_profit,
    "category_orders": get_category_orders,

    # Category ranking
    "highest_sales_category": get_highest_sales_category,
    "lowest_sales_category": get_lowest_sales_category,

    "highest_profit_category": get_highest_profit_category,
    "lowest_profit_category": get_lowest_profit_category,

    "highest_orders_category": get_highest_orders_category,
    "lowest_orders_category": get_lowest_orders_category,

    # -------------------------
    # MONTHLY
    # -------------------------

    "monthly_profit": get_monthly_profit,
    "monthly_revenue": get_monthly_revenue,
    "monthly_sales": get_monthly_sales,

    # Monthly ranking
    "highest_sales_month": get_highest_sales_month,
    "lowest_sales_month": get_lowest_sales_month,

    "highest_revenue_month": get_highest_revenue_month,
    "lowest_revenue_month": get_lowest_revenue_month,

    "highest_profit_month": get_highest_profit_month,
    "lowest_profit_month": get_lowest_profit_month,

    # -------------------------
    # DISTRIBUTION
    # -------------------------

    "sales_distribution": get_sales_distribution,

    # -------------------------
    # RELATIONSHIPS
    # -------------------------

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

    The question parameter is accepted for compatibility
    with ReasoningAgent.
    """

    if tool_name not in TOOLS:
        raise ValueError(
            f"Unknown analytics tool: {tool_name}"
        )

    return await TOOLS[tool_name]()