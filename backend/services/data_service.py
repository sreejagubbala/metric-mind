import pandas as pd
from functools import lru_cache

from backend.config import DATASET_PATH


# ============================================================
# LOAD DATASET
# ============================================================

@lru_cache(maxsize=1)
def load_data() -> pd.DataFrame:

    if not DATASET_PATH.exists():
        raise FileNotFoundError(
            f"Dataset not found: {DATASET_PATH}"
        )

    return pd.read_csv(DATASET_PATH)


# ============================================================
# SUMMARY
# ============================================================

@lru_cache(maxsize=1)
def get_summary_data():

    df = load_data()

    sales = float(
        df["Sales"].sum()
    )

    profit = float(
        df["Profit"].sum()
    )

    if "Order ID" in df.columns:
        orders = int(
            df["Order ID"].nunique()
        )
    else:
        orders = int(
            len(df)
        )

    if "Quantity" in df.columns:
        quantity = int(
            df["Quantity"].sum()
        )
    else:
        quantity = 0

    margin = (
        (profit / sales) * 100
        if sales != 0
        else 0
    )

    return {
        "total_sales": sales,
        "total_profit": profit,
        "total_orders": orders,
        "total_quantity": quantity,
        "margin": float(margin),
    }


# ============================================================
# SALES
# ============================================================

@lru_cache(maxsize=1)
def get_sales_data():

    df = load_data()

    return {
        "total_sales": float(
            df["Sales"].sum()
        )
    }


# ============================================================
# PROFIT
# ============================================================

@lru_cache(maxsize=1)
def get_profit_data():

    df = load_data()

    return {
        "total_profit": float(
            df["Profit"].sum()
        )
    }


# ============================================================
# ORDERS
# ============================================================

@lru_cache(maxsize=1)
def get_order_data():

    df = load_data()

    if "Order ID" in df.columns:

        total_orders = (
            df["Order ID"].nunique()
        )

    else:

        total_orders = len(df)

    return {
        "total_orders": int(
            total_orders
        )
    }


# ============================================================
# QUANTITY
# ============================================================

@lru_cache(maxsize=1)
def get_quantity_data():

    df = load_data()

    if "Quantity" not in df.columns:

        return {
            "total_quantity": 0
        }

    return {
        "total_quantity": int(
            df["Quantity"].sum()
        )
    }


# ============================================================
# MARGIN
# ============================================================

@lru_cache(maxsize=1)
def get_margin_data():

    df = load_data()

    sales = float(
        df["Sales"].sum()
    )

    profit = float(
        df["Profit"].sum()
    )

    margin = (
        (profit / sales) * 100
        if sales != 0
        else 0
    )

    return {
        "margin": float(margin)
    }


# ============================================================
# SALES DISTRIBUTION
# ============================================================

@lru_cache(maxsize=1)
def get_sales_distribution():

    df = load_data()

    if "Category" not in df.columns:
        return []

    result = (
        df.groupby(
            "Category",
            as_index=False
        )["Sales"]
        .sum()
    )

    result = result.rename(
        columns={
            "Category": "category",
            "Sales": "sales"
        }
    )

    result["sales"] = (
        result["sales"]
        .astype(float)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# SALES BY REGION
# ============================================================

@lru_cache(maxsize=1)
def get_region_data():

    df = load_data()

    if "Region" not in df.columns:
        return []

    result = (
        df.groupby(
            "Region",
            as_index=False
        )["Sales"]
        .sum()
    )

    result = result.rename(
        columns={
            "Region": "region",
            "Sales": "sales"
        }
    )

    result["sales"] = (
        result["sales"]
        .astype(float)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# PROFIT BY REGION
# ============================================================

@lru_cache(maxsize=1)
def get_region_profit_data():

    df = load_data()

    if "Region" not in df.columns:
        return []

    result = (
        df.groupby(
            "Region",
            as_index=False
        )["Profit"]
        .sum()
    )

    result = result.rename(
        columns={
            "Region": "region",
            "Profit": "profit"
        }
    )

    result["profit"] = (
        result["profit"]
        .astype(float)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# SALES BY CATEGORY
# ============================================================

@lru_cache(maxsize=1)
def get_category_data():

    df = load_data()

    if "Category" not in df.columns:
        return []

    result = (
        df.groupby(
            "Category",
            as_index=False
        )["Sales"]
        .sum()
    )

    result = result.rename(
        columns={
            "Category": "category",
            "Sales": "sales"
        }
    )

    result["sales"] = (
        result["sales"]
        .astype(float)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# ORDERS BY CATEGORY
# ============================================================

@lru_cache(maxsize=1)
def get_category_orders_data():

    df = load_data()

    if "Category" not in df.columns:
        return []

    if "Order ID" in df.columns:

        result = (
            df.groupby("Category")["Order ID"]
            .nunique()
            .reset_index()
        )

        result = result.rename(
            columns={
                "Category": "category",
                "Order ID": "orders"
            }
        )

    else:

        result = (
            df.groupby("Category")
            .size()
            .reset_index(
                name="orders"
            )
        )

        result = result.rename(
            columns={
                "Category": "category"
            }
        )

    result["orders"] = (
        result["orders"]
        .astype(int)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# MONTHLY REVENUE
# ============================================================

@lru_cache(maxsize=1)
def get_monthly_revenue():

    df = load_data()

    if "Order Date" not in df.columns:
        return []

    temp = df[
        ["Order Date", "Sales"]
    ].copy()

    temp["Order Date"] = pd.to_datetime(
        temp["Order Date"],
        errors="coerce"
    )

    temp = temp.dropna(
        subset=["Order Date"]
    )

    result = (
        temp.groupby(
            temp["Order Date"]
            .dt.to_period("M")
        )["Sales"]
        .sum()
        .reset_index()
    )

    result["Order Date"] = (
        result["Order Date"]
        .astype(str)
    )

    result = result.rename(
        columns={
            "Order Date": "month",
            "Sales": "revenue"
        }
    )

    result["revenue"] = (
        result["revenue"]
        .astype(float)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# SALES VS PROFIT
# ============================================================

@lru_cache(maxsize=1)
def get_sales_profit_data():

    df = load_data()

    if not all(
        column in df.columns
        for column in [
            "Sales",
            "Profit"
        ]
    ):
        return []

    result = df[
        ["Sales", "Profit"]
    ].dropna()

    # Limit scatter points for performance
    if len(result) > 1000:

        result = result.sample(
            n=1000,
            random_state=42
        )

    result = result.rename(
        columns={
            "Sales": "sales",
            "Profit": "profit"
        }
    )

    result["sales"] = (
        result["sales"]
        .astype(float)
    )

    result["profit"] = (
        result["profit"]
        .astype(float)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# DISCOUNT VS PROFIT
# ============================================================

@lru_cache(maxsize=1)
def get_discount_profit_data():

    df = load_data()

    if not all(
        column in df.columns
        for column in [
            "Discount",
            "Profit"
        ]
    ):
        return []

    result = df[
        ["Discount", "Profit"]
    ].dropna()

    if len(result) > 1000:

        result = result.sample(
            n=1000,
            random_state=42
        )

    result = result.rename(
        columns={
            "Discount": "discount",
            "Profit": "profit"
        }
    )

    result["discount"] = (
        result["discount"]
        .astype(float)
    )

    result["profit"] = (
        result["profit"]
        .astype(float)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# QUANTITY VS SALES
# ============================================================

@lru_cache(maxsize=1)
def get_quantity_sales_data():

    df = load_data()

    if not all(
        column in df.columns
        for column in [
            "Quantity",
            "Sales"
        ]
    ):
        return []

    result = df[
        ["Quantity", "Sales"]
    ].dropna()

    if len(result) > 1000:

        result = result.sample(
            n=1000,
            random_state=42
        )

    result = result.rename(
        columns={
            "Quantity": "quantity",
            "Sales": "sales"
        }
    )

    result["quantity"] = (
        result["quantity"]
        .astype(float)
    )

    result["sales"] = (
        result["sales"]
        .astype(float)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# ALL ANALYTICS
# ============================================================

@lru_cache(maxsize=1)
def get_all_analytics():

    return {

        "summary":
            get_summary_data(),

        "sales":
            get_sales_data(),

        "profit":
            get_profit_data(),

        "orders":
            get_order_data(),

        "quantity":
            get_quantity_data(),

        "margin":
            get_margin_data(),

        "sales_distribution":
            get_sales_distribution(),

        "region_sales":
            get_region_data(),

        "region_profit":
            get_region_profit_data(),

        "category_sales":
            get_category_data(),

        "category_orders":
            get_category_orders_data(),

        "monthly_revenue":
            get_monthly_revenue(),

        "sales_vs_profit":
            get_sales_profit_data(),

        "discount_vs_profit":
            get_discount_profit_data(),

        "quantity_vs_sales":
            get_quantity_sales_data(),
    }