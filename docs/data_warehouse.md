# MetricMind — Data Warehouse

## 1. Overview

The MetricMind data warehouse layer provides the structured source data used by the analytics system. The project uses the **Global Superstore** dataset as the primary business dataset.

The warehouse layer prepares raw sales data so that it can be consumed consistently by dbt and the Cube semantic layer.

## 2. Data Source

MetricMind uses the Global Superstore dataset containing business information such as:

- Orders
- Sales
- Profit
- Quantity
- Discounts
- Products
- Categories
- Sub-Categories
- Customers
- Regions
- Countries
- Order dates
- Shipping information

The raw dataset is stored under the project datasets directory.

Typical location:

```text
datasets/
└── raw/
    └── global_superstore.csv
```

## 3. Database

PostgreSQL is used as the warehouse database.

The backend and warehouse components connect to PostgreSQL through a database URL configured through environment variables.

Example:

```env
DATABASE_URL=postgresql://postgres:<password>@localhost:5432/metricmind
```

Do not commit real passwords or credentials to GitHub.

## 4. Loading Data

The raw CSV data is loaded into PostgreSQL before dbt transformations are executed.

The project includes a data-loading workflow that reads the CSV and inserts the records into PostgreSQL.

The general workflow is:

```text
Global Superstore CSV
        ↓
Data Loader
        ↓
PostgreSQL
        ↓
dbt transformations
        ↓
Semantic Layer
```

## 5. dbt

dbt is used to transform and organize warehouse data.

The warehouse project contains the dbt configuration and models required to prepare the data for analytics.

Typical structure:

```text
warehouse/
├── logs/
│   └── dbt.log
├── metricmind_dbt/
│   ├── analyses/
│   │   └── .gitkeep
│   ├── logs/
│   ├── macros/
│   │   ├── warehouse/
│   │   │   └── ...
│   │   ├── calculate_average.sql
│   │   ├── calculate_discount.sql
│   │   └── calculate_margin.sql
│   │
│   ├── models/
│   │   ├── staging/
│   │   │   ├── stg_superstore.sql
│   │   │   └── schema.yml
│   │   └── marts/
│   │       ├── facts/
│   │       │   ├── metrics/
│   │       │   │   ├── cost_model.sql
│   │       │   │   ├── margin_model.sql
│   │       │   │   ├── profit_model.sql
│   │       │   │   └── revenue_model.sql
│   │       │   │
│   │       │   ├── fact_sales.sql
│   │       │   ├── dim_customer.sql
│   │       │   ├── dim_product.sql
│   │       │   └── dim_region.sql
│   │       │
│   │       └── analytics/
│   │           ├── category_sales.sql
│   │           ├── customer_segments.sql
│   │           ├── monthly_sales.sql
│   │           ├── regional_sales.sql
│   │           ├── sales_trend.sql
│   │           ├── top_customers.sql
│   │           └── top_products.sql
│   ├── seeds/
│   │   └── .gitkeep
│   ├── snapshots/
│   │   └── .gitkeep
│   ├── target/
│   │   └── ...
│   ├── tests/
│   │   └── .gitkeep
│   ├── .gitignore
│   ├── dbt_project.yml
│   └── README.md
│
└── README.md
```

The exact model names can vary depending on the current warehouse implementation.

## 6. Data Transformation

The warehouse transformation layer is responsible for:

- Cleaning source data
- Standardizing column names
- Converting data types
- Preparing dates
- Creating analytical fields
- Creating reusable datasets for the semantic layer

This prevents business logic from being duplicated across the frontend, backend, and AI agent.

## 7. PostgreSQL Verification

Useful commands for checking the database:

```sql
SELECT * FROM users;
```

For analytical warehouse tables, use:

```sql
SELECT COUNT(*) FROM <table_name>;
```

and:

```sql
SELECT * FROM <table_name> LIMIT 10;
```

## 8. dbt Commands

From the warehouse directory:

```bash
dbt debug
```

Run models:

```bash
dbt run
```

Test models:

```bash
dbt test
```

Build models and tests:

```bash
dbt build
```

## 9. Warehouse Role in MetricMind

The warehouse is the foundation of the analytics pipeline.

It provides reliable structured data to the semantic layer, which then exposes business metrics to the AI agent.

```text
Raw Dataset
    ↓
PostgreSQL
    ↓
dbt
    ↓
Analytical Models
    ↓
Cube Semantic Layer
    ↓
AI Agent
```

## 10. Summary

The data warehouse layer ensures that MetricMind operates on structured and consistent business data instead of allowing every application component to independently interpret the raw CSV.
