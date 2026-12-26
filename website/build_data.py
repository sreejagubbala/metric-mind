"""Build website/data.js from the processed Global Superstore dataset.

Run from the repository root:
    python website/build_data.py
"""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = ROOT / "datasets" / "processed" / "clean_global_superstore.csv"
OUT_PATH = ROOT / "website" / "data.js"


def money(value: float) -> float:
    return round(float(value), 2)


def main() -> None:
    df = pd.read_csv(CSV_PATH)
    df["order_date"] = pd.to_datetime(df["order_date"], errors="coerce")
    df = df.dropna(subset=["order_date"])

    def grouped(col: str) -> list[dict]:
        g = (
            df.groupby(col)
            .agg(
                sales=("sales", "sum"),
                profit=("profit", "sum"),
                orders=("order_id", "nunique"),
                quantity=("quantity", "sum"),
            )
            .sort_values("sales", ascending=False)
        )
        rows = []
        for name, r in g.iterrows():
            rows.append(
                {
                    "name": str(name),
                    "sales": money(r["sales"]),
                    "profit": money(r["profit"]),
                    "orders": int(r["orders"]),
                    "quantity": int(r["quantity"]),
                    "margin": round(float(r["profit"]) / float(r["sales"]) * 100, 2)
                    if r["sales"]
                    else 0,
                }
            )
        return rows

    total_sales = float(df["sales"].sum())
    total_profit = float(df["profit"].sum())

    monthly = (
        df.set_index("order_date")
        .resample("ME")
        .agg(sales=("sales", "sum"), profit=("profit", "sum"), orders=("order_id", "nunique"))
        .reset_index()
    )
    monthly_rows = [
        {
            "month": r["order_date"].strftime("%Y-%m"),
            "label": r["order_date"].strftime("%b %Y"),
            "sales": money(r["sales"]),
            "profit": money(r["profit"]),
            "orders": int(r["orders"]),
        }
        for _, r in monthly.iterrows()
        if r["sales"] > 0
    ]

    customers = (
        df.groupby(["customer_id", "customer_name"])
        .agg(
            sales=("sales", "sum"),
            profit=("profit", "sum"),
            orders=("order_id", "nunique"),
        )
        .sort_values("sales", ascending=False)
        .head(10)
    )
    top_customers = [
        {
            "id": str(idx[0]),
            "name": str(idx[1]),
            "sales": money(r["sales"]),
            "profit": money(r["profit"]),
            "orders": int(r["orders"]),
        }
        for idx, r in customers.iterrows()
    ]

    customers_profit = (
        df.groupby(["customer_id", "customer_name"])
        .agg(sales=("sales", "sum"), profit=("profit", "sum"), orders=("order_id", "nunique"))
        .sort_values("profit", ascending=False)
        .head(5)
    )
    top_customers_profit = [
        {
            "id": str(idx[0]),
            "name": str(idx[1]),
            "sales": money(r["sales"]),
            "profit": money(r["profit"]),
            "orders": int(r["orders"]),
        }
        for idx, r in customers_profit.iterrows()
    ]

    products = (
        df.groupby(["product_name", "category"])
        .agg(
            sales=("sales", "sum"),
            profit=("profit", "sum"),
            quantity=("quantity", "sum"),
        )
        .sort_values("sales", ascending=False)
        .head(10)
    )
    top_products = [
        {
            "name": str(idx[0]),
            "category": str(idx[1]),
            "sales": money(r["sales"]),
            "profit": money(r["profit"]),
            "quantity": int(r["quantity"]),
        }
        for idx, r in products.iterrows()
    ]

    categories = grouped("category")
    discount_by_category = df.groupby("category")["discount"].mean()
    for row in categories:
        row["avg_discount"] = round(float(discount_by_category.get(row["name"], 0)) * 100, 1)

    bands = [
        ("0%", 0, 0),
        ("1–10%", 0.0001, 0.1),
        ("11–20%", 0.1001, 0.2),
        ("21–30%", 0.2001, 0.3),
        ("31–40%", 0.3001, 0.4),
        ("41–50%", 0.4001, 0.5),
        ("51%+", 0.5001, 1.0),
    ]
    discount_bands = []
    for label, low, high in bands:
        part = df[(df["discount"] >= low) & (df["discount"] <= high)]
        if len(part) == 0:
            continue
        discount_bands.append(
            {
                "band": label,
                "sales": money(part["sales"].sum()),
                "profit": money(part["profit"].sum()),
                "lines": int(len(part)),
            }
        )

    scatter = df[["sales", "profit"]].sample(n=400, random_state=42)
    scatter_points = [
        {"sales": money(r["sales"]), "profit": money(r["profit"])} for _, r in scatter.iterrows()
    ]

    loss_lines = df[df["profit"] < 0]

    data = {
        "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "summary": {
            "total_sales": money(total_sales),
            "total_profit": money(total_profit),
            "profit_margin": round(total_profit / total_sales * 100, 2),
            "total_orders": int(df["order_id"].nunique()),
            "total_quantity": int(df["quantity"].sum()),
            "order_lines": int(len(df)),
            "customers": int(df["customer_id"].nunique()),
            "products": int(df["product_id"].nunique()),
            "avg_order_value": round(total_sales / df["order_id"].nunique(), 2),
            "date_start": df["order_date"].min().strftime("%b %Y"),
            "date_end": df["order_date"].max().strftime("%b %Y"),
            "loss_lines": int(len(loss_lines)),
            "loss_total": money(loss_lines["profit"].sum()),
            "avg_discount": round(float(df["discount"].mean()) * 100, 2),
        },
        "regions": grouped("region"),
        "categories": categories,
        "sub_categories": grouped("sub_category"),
        "segments": grouped("segment"),
        "ship_modes": grouped("ship_mode"),
        "states": grouped("state")[:15],
        "cities": grouped("city")[:15],
        "monthly": monthly_rows,
        "top_customers": top_customers,
        "top_customers_profit": top_customers_profit,
        "top_products": top_products,
        "discount_bands": discount_bands,
        "scatter": scatter_points,
    }

    content = (
        "// Generated by website/build_data.py from the Global Superstore dataset. Do not edit by hand.\n"
        "window.METRICMIND_DATA = "
        + json.dumps(data, separators=(",", ":"))
        + ";\n"
    )
    OUT_PATH.write_text(content, encoding="utf-8")
    print(f"Wrote {OUT_PATH} ({len(content):,} bytes)")
    print(json.dumps(data["summary"], indent=2))


if __name__ == "__main__":
    main()
