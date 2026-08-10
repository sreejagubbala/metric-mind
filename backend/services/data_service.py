import pandas as pd

from backend.config import DATASET_PATH

# ============================================================
# LOAD DATA
# ============================================================

def load_data() -> pd.DataFrame:
    if not DATASET_PATH.exists():
        raise FileNotFoundError(
            f"Dataset not found: {DATASET_PATH}"
        )

    return pd.read_csv(DATASET_PATH)


# ============================================================
# BASIC KPIs
# ============================================================

def get_sales_data():
    df = load_data()

    return {
        "total_sales": float(
            df["Sales"].sum()
        )
    }


def get_profit_data():
    df = load_data()

    return {
        "total_profit": float(
            df["Profit"].sum()
        )
    }


def get_order_data():
    df = load_data()

    if "Order ID" in df.columns:
        total_orders = df["Order ID"].nunique()
    else:
        total_orders = len(df)

    return {
        "total_orders": int(total_orders)
    }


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
# REGION
# ============================================================

def get_region_data():
    df = load_data()

    if "Region" not in df.columns:
        return []

    result = (
        df.groupby("Region")["Sales"]
        .sum()
        .reset_index()
    )

    result = result.rename(
        columns={
            "Sales": "sales"
        }
    )

    result["sales"] = result["sales"].astype(float)

    return result.to_dict(
        orient="records"
    )


def get_region_profit_data():
    df = load_data()

    if "Region" not in df.columns:
        return []

    result = (
        df.groupby("Region")["Profit"]
        .sum()
        .reset_index()
    )

    result = result.rename(
        columns={
            "Profit": "profit"
        }
    )

    result["profit"] = result["profit"].astype(float)

    return result.to_dict(
        orient="records"
    )


def get_region_orders_data():
    df = load_data()

    if "Region" not in df.columns:
        return []

    if "Order ID" in df.columns:

        result = (
            df.groupby("Region")["Order ID"]
            .nunique()
            .reset_index()
        )

        result = result.rename(
            columns={
                "Order ID": "orders"
            }
        )

    else:

        result = (
            df.groupby("Region")
            .size()
            .reset_index(
                name="orders"
            )
        )

    result["orders"] = result["orders"].astype(int)

    return result.to_dict(
        orient="records"
    )


# ============================================================
# CATEGORY
# ============================================================

def get_category_data():
    df = load_data()

    if "Category" not in df.columns:
        return []

    result = (
        df.groupby("Category")["Sales"]
        .sum()
        .reset_index()
    )

    result = result.rename(
        columns={
            "Sales": "sales"
        }
    )

    result["sales"] = result["sales"].astype(float)

    return result.to_dict(
        orient="records"
    )


def get_category_profit_data():
    df = load_data()

    if "Category" not in df.columns:
        return []

    result = (
        df.groupby("Category")["Profit"]
        .sum()
        .reset_index()
    )

    result = result.rename(
        columns={
            "Profit": "profit"
        }
    )

    result["profit"] = result["profit"].astype(float)

    return result.to_dict(
        orient="records"
    )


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

    result["orders"] = result["orders"].astype(int)

    return result.to_dict(
        orient="records"
    )


# ============================================================
# MONTHLY REVENUE
# ============================================================

def get_monthly_revenue():
    df = load_data()

    if "Order Date" not in df.columns:
        return []

    df["Order Date"] = pd.to_datetime(
        df["Order Date"],
        errors="coerce"
    )

    df = df.dropna(
        subset=["Order Date"]
    )

    result = (
        df.groupby(
            df["Order Date"].dt.to_period("M")
        )["Sales"]
        .sum()
        .reset_index()
    )

    result["Order Date"] = (
        result["Order Date"].astype(str)
    )

    result = result.rename(
        columns={
            "Order Date": "month",
            "Sales": "revenue"
        }
    )

    result["revenue"] = (
        result["revenue"].astype(float)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# MONTHLY SALES
# ============================================================

def get_monthly_sales_data():
    df = load_data()

    if "Order Date" not in df.columns:
        return []

    df["Order Date"] = pd.to_datetime(
        df["Order Date"],
        errors="coerce"
    )

    df = df.dropna(
        subset=["Order Date"]
    )

    result = (
        df.groupby(
            df["Order Date"].dt.to_period("M")
        )["Sales"]
        .sum()
        .reset_index()
    )

    result["Order Date"] = (
        result["Order Date"].astype(str)
    )

    result = result.rename(
        columns={
            "Order Date": "month",
            "Sales": "sales"
        }
    )

    result["sales"] = result["sales"].astype(float)

    return result.to_dict(
        orient="records"
    )


# ============================================================
# SALES DISTRIBUTION
# ============================================================

def get_sales_distribution_data():
    df = load_data()

    if "Category" not in df.columns:
        return []

    result = (
        df.groupby("Category")["Sales"]
        .sum()
        .reset_index()
    )

    result = result.rename(
        columns={
            "Category": "category",
            "Sales": "sales"
        }
    )

    result["sales"] = result["sales"].astype(float)

    return result.to_dict(
        orient="records"
    )


# ============================================================
# SCATTER - SALES VS PROFIT
# ============================================================

def get_sales_vs_profit_data():
    df = load_data()

    required = {
        "Sales",
        "Profit"
    }

    if not required.issubset(df.columns):
        return []

    result = df[
        ["Sales", "Profit"]
    ].dropna()

    result = result.rename(
        columns={
            "Sales": "sales",
            "Profit": "profit"
        }
    )

    result["sales"] = result["sales"].astype(float)
    result["profit"] = result["profit"].astype(float)

    return result.to_dict(
        orient="records"
    )


# ============================================================
# SCATTER - DISCOUNT VS PROFIT
# ============================================================

def get_discount_vs_profit_data():
    df = load_data()

    required = {
        "Discount",
        "Profit"
    }

    if not required.issubset(df.columns):
        return []

    result = df[
        ["Discount", "Profit"]
    ].dropna()

    result = result.rename(
        columns={
            "Discount": "discount",
            "Profit": "profit"
        }
    )

    result["discount"] = (
        result["discount"].astype(float)
    )

    result["profit"] = (
        result["profit"].astype(float)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# SCATTER - QUANTITY VS SALES
# ============================================================

def get_quantity_vs_sales_data():
    df = load_data()

    required = {
        "Quantity",
        "Sales"
    }

    if not required.issubset(df.columns):
        return []

    result = df[
        ["Quantity", "Sales"]
    ].dropna()

    result = result.rename(
        columns={
            "Quantity": "quantity",
            "Sales": "sales"
        }
    )

    result["quantity"] = (
        result["quantity"].astype(float)
    )

    result["sales"] = (
        result["sales"].astype(float)
    )

    return result.to_dict(
        orient="records"
    )


# ============================================================
# SUMMARY
# ============================================================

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
        "margin": float(margin)
    }