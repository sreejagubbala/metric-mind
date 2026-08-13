from semantic_client import semantic_client


# ============================================================
# HELPER FUNCTIONS
# ============================================================

def _number(value):
    """Safely convert Cube numeric values to float."""
    try:
        return float(value)
    except (TypeError, ValueError):
        return 0.0


def _highest(data, key):
    """Return the row with the highest value."""
    if not data:
        return []

    return [
        max(
            data,
            key=lambda row: _number(row.get(key))
        )
    ]


def _lowest(data, key):
    """Return the row with the lowest value."""
    if not data:
        return []

    return [
        min(
            data,
            key=lambda row: _number(row.get(key))
        )
    ]


# ============================================================
# BASIC METRICS
# ============================================================

async def get_sales():
    return semantic_client.total_revenue()


async def get_profit():
    return semantic_client.total_profit()


async def get_orders():
    return semantic_client.total_orders()


async def get_customers():
    return semantic_client.total_customers()


async def get_quantity():
    return semantic_client.total_quantity()


async def get_average_discount():
    return semantic_client.average_discount()


async def get_profit_margin():
    return semantic_client.profit_margin()


async def get_average_order_value():
    return semantic_client.average_order_value()


async def get_average_profit_per_order():
    return semantic_client.average_profit_per_order()


# ============================================================
# SUMMARY
# ============================================================

async def get_summary():

    return {
        "sales": semantic_client.total_revenue(),
        "profit": semantic_client.total_profit(),
        "orders": semantic_client.total_orders(),
        "customers": semantic_client.total_customers(),
        "quantity": semantic_client.total_quantity(),
    }


# ============================================================
# REGION
# ============================================================

async def get_regions():
    """Sales revenue by region."""
    return semantic_client.sales_by_region()


async def get_region_profit():
    """Profit by region."""
    return semantic_client.profit_by_region()


async def get_region_orders():
    """Orders by region."""
    return semantic_client.orders_by_region()


async def get_region_customers():
    """Customers by region."""
    return semantic_client.customers_by_region()


# ============================================================
# REGION RANKING
# ============================================================

async def get_highest_sales_region():

    data = semantic_client.sales_by_region()

    return _highest(
        data,
        "sales.revenue"
    )


async def get_lowest_sales_region():

    data = semantic_client.sales_by_region()

    return _lowest(
        data,
        "sales.revenue"
    )


async def get_highest_profit_region():

    data = semantic_client.profit_by_region()

    return _highest(
        data,
        "sales.profit"
    )


async def get_lowest_profit_region():

    data = semantic_client.profit_by_region()

    return _lowest(
        data,
        "sales.profit"
    )


async def get_highest_orders_region():

    data = semantic_client.orders_by_region()

    return _highest(
        data,
        "sales.orders"
    )


async def get_lowest_orders_region():

    data = semantic_client.orders_by_region()

    return _lowest(
        data,
        "sales.orders"
    )


# ============================================================
# CATEGORY
# ============================================================

async def get_categories():
    """Sales revenue by category."""
    return semantic_client.sales_by_category()


async def get_category_profit():
    return semantic_client.profit_by_category()


async def get_category_orders():
    return semantic_client.orders_by_category()


async def get_category_quantity():
    return semantic_client.quantity_by_category()


# ============================================================
# CATEGORY RANKING
# ============================================================

async def get_highest_sales_category():

    data = semantic_client.sales_by_category()

    return _highest(
        data,
        "sales.revenue"
    )


async def get_lowest_sales_category():

    data = semantic_client.sales_by_category()

    return _lowest(
        data,
        "sales.revenue"
    )


async def get_highest_profit_category():

    data = semantic_client.profit_by_category()

    return _highest(
        data,
        "sales.profit"
    )


async def get_lowest_profit_category():

    data = semantic_client.profit_by_category()

    return _lowest(
        data,
        "sales.profit"
    )


async def get_highest_orders_category():

    data = semantic_client.orders_by_category()

    return _highest(
        data,
        "sales.orders"
    )


async def get_lowest_orders_category():

    data = semantic_client.orders_by_category()

    return _lowest(
        data,
        "sales.orders"
    )

# ============================================================
# CUSTOMER
# ============================================================

async def get_customers_by_sales():
    """
    Sales revenue by customer.
    """
    return semantic_client.sales_by_customer()


async def get_top_customers():
    """
    Top 5 customers by sales.
    """
    return semantic_client.sales_by_customer(limit=5)


async def get_highest_sales_customer():
    """
    Customer with highest sales.
    """
    data = semantic_client.sales_by_customer(limit=1)

    return data


async def get_lowest_sales_customer():
    """
    Customer with lowest sales.
    """
    data = semantic_client.sales_by_customer()

    return _lowest(
        data,
        "sales.revenue"
    )


async def get_customers_by_profit():
    """
    Customers ranked by profit.
    """
    return semantic_client.profit_by_customer()


async def get_highest_profit_customer():
    """
    Customer with highest profit.
    """
    data = semantic_client.profit_by_customer(limit=1)

    return data


async def get_lowest_profit_customer():
    """
    Customer with lowest profit.
    """
    data = semantic_client.profit_by_customer()

    return _lowest(
        data,
        "sales.profit"
    )


async def get_top_customer_orders():
    """
    Customers ranked by number of orders.
    """
    return semantic_client.orders_by_customer(limit=5)


# ============================================================
# SUB-CATEGORY
# ============================================================

async def get_subcategories():
    return semantic_client.sales_by_subcategory()


async def get_subcategory_profit():
    return semantic_client.profit_by_subcategory()


async def get_highest_sales_subcategory():

    data = semantic_client.sales_by_subcategory()

    return _highest(
        data,
        "sales.revenue"
    )


async def get_lowest_sales_subcategory():

    data = semantic_client.sales_by_subcategory()

    return _lowest(
        data,
        "sales.revenue"
    )


async def get_highest_profit_subcategory():

    data = semantic_client.profit_by_subcategory()

    return _highest(
        data,
        "sales.profit"
    )


async def get_lowest_profit_subcategory():

    data = semantic_client.profit_by_subcategory()

    return _lowest(
        data,
        "sales.profit"
    )


# ============================================================
# MONTHLY
# ============================================================

async def get_monthly_revenue():
    return semantic_client.monthly_revenue()


async def get_monthly_sales():
    return semantic_client.monthly_revenue()


async def get_monthly_profit():
    return semantic_client.monthly_profit()


async def get_monthly_orders():
    return semantic_client.monthly_orders()


# ============================================================
# MONTHLY RANKING
# ============================================================

async def get_highest_sales_month():

    data = semantic_client.monthly_revenue()

    return _highest(
        data,
        "sales.revenue"
    )


async def get_lowest_sales_month():

    data = semantic_client.monthly_revenue()

    return _lowest(
        data,
        "sales.revenue"
    )


async def get_highest_revenue_month():

    data = semantic_client.monthly_revenue()

    return _highest(
        data,
        "sales.revenue"
    )


async def get_lowest_revenue_month():

    data = semantic_client.monthly_revenue()

    return _lowest(
        data,
        "sales.revenue"
    )


async def get_highest_profit_month():

    data = semantic_client.monthly_profit()

    return _highest(
        data,
        "sales.profit"
    )


async def get_lowest_profit_month():

    data = semantic_client.monthly_profit()

    return _lowest(
        data,
        "sales.profit"
    )


# ============================================================
# YEARLY
# ============================================================

async def get_yearly_revenue():
    return semantic_client.yearly_revenue()


async def get_yearly_profit():
    return semantic_client.yearly_profit()

# ============================================================
# YEARLY RANKING
# ============================================================

async def get_highest_revenue_year():

    data = semantic_client.yearly_revenue()

    return _highest(
        data,
        "sales.revenue"
    )


async def get_lowest_revenue_year():

    data = semantic_client.yearly_revenue()

    return _lowest(
        data,
        "sales.revenue"
    )


async def get_highest_profit_year():

    data = semantic_client.yearly_profit()

    return _highest(
        data,
        "sales.profit"
    )


async def get_lowest_profit_year():

    data = semantic_client.yearly_profit()

    return _lowest(
        data,
        "sales.profit"
    )


# ============================================================
# PRODUCTS
# ============================================================

async def get_top_products():

    return semantic_client.sales_by_product(
        limit=10
    )


async def get_top_products_5():

    return semantic_client.sales_by_product(
        limit=5
    )


# ============================================================
# SALES DISTRIBUTION
# ============================================================

async def get_sales_distribution():

    return semantic_client.sales_by_category()


# ============================================================
# RELATIONSHIPS
# ============================================================

async def get_sales_vs_profit():

    return semantic_client.query(
        measures=[
            "sales.revenue",
            "sales.profit"
        ],
        dimensions=[
            "sales.region"
        ]
    )


async def get_discount_vs_profit():

    return semantic_client.query(
        measures=[
            "sales.profit"
        ],
        dimensions=[
            "sales.discount"
        ]
    )


async def get_quantity_vs_sales():

    return semantic_client.query(
        measures=[
            "sales.revenue"
        ],
        dimensions=[
            "sales.quantity"
        ]
    )


# ============================================================
# TOOL MAP
# ============================================================

TOOLS = {

    # --------------------------------------------------------
    # BASIC
    # --------------------------------------------------------

    "sales": get_sales,
    "revenue": get_sales,
    "total_sales": get_sales,

    "profit": get_profit,
    "total_profit": get_profit,

    "orders": get_orders,
    "total_orders": get_orders,

    "customers": get_customers,
    "total_customers": get_customers,

    "quantity": get_quantity,

    "average_discount": get_average_discount,
    "profit_margin": get_profit_margin,
    "average_order_value": get_average_order_value,
    "average_profit_per_order": get_average_profit_per_order,

    "summary": get_summary,

    # --------------------------------------------------------
    # REGION
    # --------------------------------------------------------

    # IMPORTANT:
    # QueryAgent may return "sales_by_region"
    # so this key MUST exist.

    "sales_by_region": get_regions,
    "regions": get_regions,

    "region_profit": get_region_profit,
    "profit_by_region": get_region_profit,

    "region_orders": get_region_orders,
    "orders_by_region": get_region_orders,

    "region_customers": get_region_customers,
    "customers_by_region": get_region_customers,

    "highest_sales_region": get_highest_sales_region,
    "lowest_sales_region": get_lowest_sales_region,

    "highest_profit_region": get_highest_profit_region,
    "lowest_profit_region": get_lowest_profit_region,

    "highest_orders_region": get_highest_orders_region,
    "lowest_orders_region": get_lowest_orders_region,

    # --------------------------------------------------------
    # CATEGORY
    # --------------------------------------------------------

    "sales_by_category": get_categories,
    "categories": get_categories,

    "category_profit": get_category_profit,
    "profit_by_category": get_category_profit,

    "category_orders": get_category_orders,
    "orders_by_category": get_category_orders,

    "category_quantity": get_category_quantity,
    "quantity_by_category": get_category_quantity,

    "highest_sales_category": get_highest_sales_category,
    "lowest_sales_category": get_lowest_sales_category,

    "highest_profit_category": get_highest_profit_category,
    "lowest_profit_category": get_lowest_profit_category,

    "highest_orders_category": get_highest_orders_category,
    "lowest_orders_category": get_lowest_orders_category,

    # --------------------------------------------------------
    # CUSTOMER
    # --------------------------------------------------------

    "sales_by_customer": get_customers_by_sales,
    "customers_by_sales": get_customers_by_sales,

    "top_customers": get_top_customers,
    "top_5_customers": get_top_customers,

    "highest_sales_customer": get_highest_sales_customer,
    "lowest_sales_customer": get_lowest_sales_customer,

    "customers_by_profit": get_customers_by_profit,
    "highest_profit_customer": get_highest_profit_customer,
    "lowest_profit_customer": get_lowest_profit_customer,

    "top_customer_orders": get_top_customer_orders,

    # --------------------------------------------------------
    # SUB-CATEGORY
    # --------------------------------------------------------

    "subcategories": get_subcategories,
    "sales_by_subcategory": get_subcategories,

    "subcategory_profit": get_subcategory_profit,
    "profit_by_subcategory": get_subcategory_profit,

    "highest_sales_subcategory": get_highest_sales_subcategory,
    "lowest_sales_subcategory": get_lowest_sales_subcategory,

    "highest_profit_subcategory": get_highest_profit_subcategory,
    "lowest_profit_subcategory": get_lowest_profit_subcategory,

    # --------------------------------------------------------
    # MONTHLY
    # --------------------------------------------------------

    "monthly_sales": get_monthly_sales,
    "monthly_revenue": get_monthly_revenue,
    "monthly_profit": get_monthly_profit,
    "monthly_orders": get_monthly_orders,

    "highest_sales_month": get_highest_sales_month,
    "lowest_sales_month": get_lowest_sales_month,

    "highest_revenue_month": get_highest_revenue_month,
    "lowest_revenue_month": get_lowest_revenue_month,

    "highest_profit_month": get_highest_profit_month,
    "lowest_profit_month": get_lowest_profit_month,

    # --------------------------------------------------------
    # YEARLY
    # --------------------------------------------------------

    "yearly_revenue": get_yearly_revenue,
    "yearly_profit": get_yearly_profit,

    # --------------------------------------------------------
    # YEARLY RANKING
    # --------------------------------------------------------

    "highest_revenue_year": get_highest_revenue_year,
    "lowest_revenue_year": get_lowest_revenue_year,

    "highest_profit_year": get_highest_profit_year,
    "lowest_profit_year": get_lowest_profit_year,

    # --------------------------------------------------------
    # PRODUCTS
    # --------------------------------------------------------

    "top_products": get_top_products,
    "top_products_5": get_top_products_5,

    # --------------------------------------------------------
    # DISTRIBUTION
    # --------------------------------------------------------

    "sales_distribution": get_sales_distribution,

    # --------------------------------------------------------
    # RELATIONSHIPS
    # --------------------------------------------------------

    "sales_vs_profit": get_sales_vs_profit,
    "discount_vs_profit": get_discount_vs_profit,
    "quantity_vs_sales": get_quantity_vs_sales,
}


# ============================================================
# EXECUTE TOOL
# ============================================================

async def execute_tool(
    tool_name: str,
    question: str | None = None
):
    """
    Execute the selected analytics tool.
    """

    if tool_name not in TOOLS:
        raise ValueError(
            f"Unknown analytics tool: {tool_name}"
        )

    tool_function = TOOLS[tool_name]

    return await tool_function()