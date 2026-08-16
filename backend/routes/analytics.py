from fastapi import APIRouter

from backend.services.data_service import (
    get_all_analytics,
    get_sales_data,
    get_profit_data,
    get_order_data,
    get_quantity_data,
    get_margin_data,
    get_sales_distribution,
    get_region_data,
    get_region_profit_data,
    get_category_data,
    get_category_orders_data,
    get_monthly_revenue,
    get_sales_profit_data,
    get_discount_profit_data,
    get_quantity_sales_data,
)


router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


# ============================================================
# ALL ANALYTICS
# ============================================================

@router.get("/all")
def all_analytics():

    return get_all_analytics()


# ============================================================
# SUMMARY
# ============================================================

@router.get("/summary")
def summary():

    data = get_all_analytics()

    return data["summary"]


# ============================================================
# BASIC ANALYTICS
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
# SALES DISTRIBUTION
# ============================================================

@router.get("/sales-distribution")
def sales_distribution():

    return get_sales_distribution()


# ============================================================
# REGIONS
# ============================================================

@router.get("/regions")
def regions():

    return get_region_data()


@router.get("/region-profit")
def region_profit():

    return get_region_profit_data()


# ============================================================
# CATEGORIES
# ============================================================

@router.get("/categories")
def categories():

    return get_category_data()


@router.get("/category-orders")
def category_orders():

    return get_category_orders_data()


# ============================================================
# MONTHLY REVENUE
# ============================================================

@router.get("/monthly-revenue")
def monthly_revenue():

    return get_monthly_revenue()


# ============================================================
# SCATTER DATA
# ============================================================

@router.get("/sales-vs-profit")
def sales_vs_profit():

    return get_sales_profit_data()


@router.get("/discount-vs-profit")
def discount_vs_profit():

    return get_discount_profit_data()


@router.get("/quantity-vs-sales")
def quantity_vs_sales():

    return get_quantity_sales_data()