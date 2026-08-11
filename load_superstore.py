from pathlib import Path
import pandas as pd
from dotenv import load_dotenv
from sqlalchemy import create_engine
import os

# Load backend .env
load_dotenv("backend/.env")

DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL is missing from backend/.env")

engine = create_engine(DATABASE_URL)

CSV_PATH = Path("datasets/raw/global_superstore.csv")

df = pd.read_csv(CSV_PATH)

df = df.rename(columns={
    "Row ID": "row_id",
    "Order ID": "order_id",
    "Order Date": "order_date",
    "Ship Date": "ship_date",
    "Ship Mode": "ship_mode",
    "Customer ID": "customer_id",
    "Customer Name": "customer_name",
    "Segment": "segment",
    "Country": "country",
    "City": "city",
    "State": "state",
    "Postal Code": "postal_code",
    "Region": "region",
    "Product ID": "product_id",
    "Category": "category",
    "Sub-Category": "sub_category",
    "Product Name": "product_name",
    "Sales": "sales",
    "Quantity": "quantity",
    "Discount": "discount",
    "Profit": "profit",
})

df.to_sql(
    "superstore",
    engine,
    schema="public",
    if_exists="append",
    index=False,
)

print(f"Successfully loaded {len(df)} rows into public.superstore")