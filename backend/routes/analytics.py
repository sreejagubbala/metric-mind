from fastapi import APIRouter

from backend.services.data_service import (
    get_sales_data,
    get_profit_data,
    get_order_data,
    get_quantity_data,
    get_margin_data,
    get_region_data,
    get_region_profit_data,
    get_region_orders_data,
    get_category_data,
    get_category_profit_data,
    get_category_orders_data,
    get_monthly_revenue,
    get_monthly_sales_data,
    get_sales_distribution_data,
    get_sales_vs_profit_data,
    get_discount_vs_profit_data,
    get_quantity_vs_sales_data,
    get_summary_data,
)


router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


# ============================================================
# BASIC KPI ENDPOINTS
# ============================================================

@router.get("/sales")
def sales():
    return get_sales_data()


@router.get("/profit")
def profit():
    return get_profit_data()


@router.get("/orders")
def orders():
    return get_order_data()


@router.get("/quantity")
def quantity():
    return get_quantity_data()


@router.get("/margin")
def margin():
    return get_margin_data()


# ============================================================
# SUMMARY
# ============================================================

@router.get("/summary")
def summary():
    return get_summary_data()


# ============================================================
# REGION
# ============================================================

@router.get("/regions")
def regions():
    return get_region_data()


@router.get("/region-profit")
def region_profit():
    return get_region_profit_data()


@router.get("/region-orders")
def region_orders():
    return get_region_orders_data()


# ============================================================
# CATEGORY
# ============================================================

@router.get("/categories")
def categories():
    return get_category_data()


@router.get("/category-profit")
def category_profit():
    return get_category_profit_data()


@router.get("/category-orders")
def category_orders():
    return get_category_orders_data()


# ============================================================
# MONTHLY
# ============================================================

@router.get("/monthly-revenue")
def monthly_revenue():
    return get_monthly_revenue()


@router.get("/monthly-sales")
def monthly_sales():
    return get_monthly_sales_data()


# ============================================================
# DISTRIBUTION
# ============================================================

@router.get("/sales-distribution")
def sales_distribution():
    return get_sales_distribution_data()


# ============================================================
# SCATTER
# ============================================================

@router.get("/sales-vs-profit")
def sales_vs_profit():
    return get_sales_vs_profit_data()


@router.get("/discount-vs-profit")
def discount_vs_profit():
    return get_discount_vs_profit_data()


@router.get("/quantity-vs-sales")
def quantity_vs_sales():
    return get_quantity_vs_sales_data()