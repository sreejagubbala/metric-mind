<p align="center">
  <img src="assets/images/Banner.png" alt="MetricMind Banner" width="100%">
</p>


<div align="center">


# 🚀 MetricMind

### AI-Powered Semantic Business Intelligence Engine

Transform Business Data into Actionable Insights using Artificial Intelligence, Semantic Search, and Business Intelligence.


</div>

---
<p align="center">

![Python](https://img.shields.io/badge/Python-3.12-blue?logo=python)

![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi)

![Next.js](https://img.shields.io/badge/Next.js-Frontend-black?logo=next.js)

![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue?logo=postgresql)

![dbt](https://img.shields.io/badge/dbt-Data%20Transformation-orange)

![License](https://img.shields.io/badge/License-Educational-green)

</p>

## 🌐 Live Demo

**https://metricmind-4l9r8e.freebuff.site**

A hosted, browser-only demo of MetricMind. It runs the Global Superstore analytics in your browser: KPI cards, eleven charts, an **Ask MetricMind** question box and a generated report. It needs no server or API key. The full PostgreSQL → dbt → Cube.dev → FastAPI → AI-agent stack runs locally as described below. See [website/README.md](website/README.md) for details.

---

# 📖 Overview

MetricMind is an AI-powered Semantic Business Intelligence (BI) Engine that allows users to analyze business data using natural language questions.

Instead of manually writing SQL queries or navigating complex BI reports, users can ask questions such as:

What is the total profit?
Which region has the highest sales?
Show sales by region.
Which category has the highest sales?
Which month has the least profit?
What is the monthly revenue?
Show the top customers.

MetricMind processes the user's question through an AI Agent, uses the Semantic Layer to identify the appropriate business metrics and dimensions, retrieves trusted analytics data, and presents the results through an interactive Next.js dashboard.
---

# ✨ Key Features

- 🤖 AI-powered Natural Language Querying
- 📊 Business Intelligence Dashboards
- 🏗️ PostgreSQL Data Warehouse
- 🔄 Data Transformation using dbt
- 📈 Business Metrics & Analytics
- ⚡ FastAPI Backend Services
- 🎨 Interactive Next.js Frontend
- 🔍 Semantic Query Processing
- ✅ Automated Data Quality Testing
- 📚 Auto-generated Documentation
---

# 🏗️ System Architecture

```text

                         +----------------------+
                         |        User          |
                         +----------+-----------+
                                    |
                                    v
                         +----------------------+
                         |   Next.js Frontend   |
                         |     Dashboard        |
                         +----------+-----------+
                                    |
                                    | API Request
                                    v
                         +----------------------+
                         |   FastAPI Backend    |
                         |      :8000           |
                         +----------+-----------+
                                    |
                                    | Analytics / AI Request
                                    v
                         +----------------------+
                         |      AI Agent        |
                         |      :8001           |
                         +----------+-----------+
                                    |
                                    | Semantic Query
                                    v
                         +----------------------+
                         |    Semantic Layer    |
                         |   Cube.dev :4000     |
                         +----------+-----------+
                                    |
                                    | Query
                                    v
                         +----------------------+
                         |    dbt Models        |
                         |  Warehouse Models    |
                         +----------+-----------+
                                    |
                                    v
                         +----------------------+
                         |     PostgreSQL       |
                         |    Data Warehouse    |
                         +----------+-----------+
                                    |
                                    v
                         +----------------------+
                         | Global Superstore    |
                         |     Source Data      |
                         +----------------------+
```
---

# 📂 Repository Structure

```text

metric-mind/
│
├── README.md
├── LICENSE
├── .gitignore
├── requirements.txt
├── load_superstore.py
│
├── backend/
│   ├── __init__.py
│   ├── main.py
│   ├── config.py
│   ├── database.py
│   ├── requirements.txt
│   │
│   ├── models/
│   │   ├── __init__.py
│   │   ├── query.py
│   │   └── user.py
│   │
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── ai.py
│   │   ├── analytics.py
│   │   ├── auth.py
│   │   ├── health.py
│   │   ├── integration.py
│   │   ├── query.py
│   │   ├── summary.py
│   │   └── users.py
│   │
│   ├── schemas/
│   │   └── users.py
│   │
│   ├── services/
│   │   ├── __init__.py
│   │   ├── ai_service.py
│   │   ├── data_service.py
│   │   ├── integration_service.py
│   │   └── logging_service.py
│   │
│   ├── utils/
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   └── error_handler.py
│   │
│   └── tests/
│       └── test_api.py
│
├── ai-agent/
│   ├── app.py
│   ├── config.py
│   ├── llm.py
│   ├── prompts.py
│   ├── semantic_client.py
│   ├── tools.py
│   │
│   ├── agents/
│   │   ├── reasoning_agent.py
│   │   └── visualization_agent.py
│   │
│   ├── memory/
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── login/
│   │   ├── register/
│   │   ├── forgot-password/
│   │   ├── reset-password/
│   │   ├── chat/
│   │   ├── analytics/
│   │   ├── reports/
│   │   ├── history/
│   │   └── settings/
│   │
│   ├── components/
│   ├── lib/
│   ├── public/
│   ├── package.json
│   ├── tsconfig.json
│   └── next.config.ts
│
├── semantic-layer/
│   ├── cube.js
│   ├── package.json
│   ├── docker-compose.yml
│   │
│   └── model/
│       └── sales.yml
│
├── warehouse/
│   └── metricmind_dbt/
│       ├── dbt_project.yml
│       ├── analyses/
│       ├── macros/
│       ├── models/
│       │   ├── staging/
│       │   └── marts/
│       │       ├── analytics/
│       │       ├── dimensions/
│       │       ├── facts/
│       │       └── metrics/
│       │
│       ├── seeds/
│       ├── snapshots/
│       ├── tests/
│       └── schema.yml
│
├── datasets/
│   └── raw/
│       └── global_superstore.csv
│
└── docs/
    ├── ai-agent.md
    ├── backend.md
    ├── data_warehouse.md
    ├── semantic-layer.md
    └── frontend.md
```

> **Note:** `.env` files are used for local configuration and secrets but should **not be committed to GitHub**. Add them to `.gitignore`.

---

# 🛠️ Technology Stack

| Category             | Technology                 |
| -------------------- | -------------------------- |
| Programming Language | Python 3.12                |
| Frontend             | Next.js, React, TypeScript |
| UI                   | Tailwind CSS               |
| Backend              | FastAPI                    |
| AI Agent             | Python, LLM / Groq API     |
| Semantic Layer       | Cube.dev                   |
| Data Transformation  | dbt                        |
| Data Warehouse       | PostgreSQL                 |
| Data Analysis        | SQL                        |
| Visualization        | Recharts                   |
| Testing              | Pytest, dbt tests          |
| Containerization     | Docker / Docker Compose    |
| Version Control      | Git / GitHub               |

---

# 🗄️ Data Source

MetricMind uses the **Global Superstore dataset** as its primary business dataset.

The dataset contains transactional business information such as:

* Orders
* Customers
* Products
* Categories
* Regions
* Sales
* Quantity
* Discount
* Profit
* Dates

The raw dataset is stored under:

```text
datasets/raw/global_superstore.csv
```

The data is loaded into PostgreSQL and transformed through dbt before being exposed to the Semantic Layer.

---

# 🏗️ Data Warehouse

MetricMind uses **PostgreSQL** as the central data warehouse and **dbt** for data transformation and data quality testing.

The warehouse follows a layered architecture:

```text
Raw Data
   ↓
Staging Layer
   ↓
Fact & Dimension Layer
   ↓
Metric Layer
   ↓
Analytics Layer
   ↓
Semantic Layer
```

## Staging Layer

The staging layer cleans and prepares the raw Superstore data.

Example:

```text
stg_superstore
```

Responsibilities include:

* Column standardization
* Data type conversion
* Data cleaning
* Source-level transformations
* Preparation for downstream models

---

## Fact Models

The fact layer contains transactional business data.

Example:

```text
fact_sales
```

It contains information such as:

* Order
* Customer
* Product
* Quantity
* Sales
* Discount
* Profit
* Date
* Region

---

## Dimension Models

Dimension models provide descriptive business information.

Examples:

```text
dim_customer
dim_product
dim_region
```

These dimensions support analytical queries such as:

* Sales by customer
* Sales by product
* Sales by region
* Profit by category

---

## Metric Models

Metric models define important business calculations.

Examples include:

```text
Revenue
Sales
Profit
Profit Margin
Orders
Quantity
```

These metrics provide consistent definitions for business analytics.

---

## Analytics Models

Analytics models prepare data for common business analysis.

Examples include:

```text
Monthly Sales
Monthly Revenue
Regional Sales
Category Sales
Top Products
Top Customers
Sales Trends
Customer Analysis
```

---

# 🔍 Semantic Layer

MetricMind uses **Cube.dev** as its Semantic Layer.

The Semantic Layer provides a controlled interface between the AI Agent and the analytical data.

Instead of allowing the AI Agent to directly query arbitrary database tables, business concepts are defined through semantic models.

The Semantic Layer defines:

* Measures
* Dimensions
* Business metrics
* Aggregations
* Analytical relationships
* Queryable data structures

The current semantic configuration includes the sales model:

```text
semantic-layer/
└── model/
    └── sales.yml
```

Cube.dev runs on:

```text
http://localhost:4000
```

The Semantic Layer helps MetricMind provide consistent answers for questions involving:

* Sales
* Profit
* Revenue
* Orders
* Regions
* Categories
* Products
* Customers
* Time-based analysis

---

# 🧠 AI Agent

The AI Agent is responsible for understanding natural language business questions.

It runs as a separate FastAPI service.

```text
AI Agent
Port: 8001
```

The AI Agent contains components for:

* Query classification
* Business intent detection
* Semantic Layer interaction
* Analytical reasoning
* Visualization decisions
* Natural language responses

Example question:

```text
Which region has the highest sales?
```

The AI Agent identifies the user's intent and uses the Semantic Layer to retrieve the appropriate analytical data.

Another example:

```text
Which month has the least profit?
```

The AI Agent identifies:

```text
Metric  → Profit
Dimension → Month
Operation → Minimum
```

and retrieves the required result through the Semantic Layer.

---

# ⚡ FastAPI Backend

The FastAPI backend acts as the main application API layer.

Default port:

```text
8000
```

The backend handles:

* Authentication
* User registration
* Login
* Password reset
* Analytics APIs
* Summary APIs
* AI Agent integration
* Health checks
* User APIs
* Query APIs

The backend communicates with the AI Agent through the configured AI Agent URL.

Example:

```text
Frontend
   ↓
FastAPI Backend :8000
   ↓
AI Agent :8001
```

---

# 🎨 Frontend

MetricMind uses **Next.js, React, TypeScript, and Tailwind CSS** for the frontend.

The frontend provides an interactive interface for business analytics.

Main application sections include:

```text
Home
Chat
Analytics
Reports
History
Settings
```

## Chat

The Chat interface allows users to ask natural language business questions.

Example:

```text
Show sales by regions
```

The response is retrieved through:

```text
Frontend
    ↓
FastAPI
    ↓
AI Agent
    ↓
Semantic Layer
    ↓
PostgreSQL
```

---

## Analytics

The Analytics page provides visual representations of business data.

It can display:

* Sales charts
* Profit charts
* Revenue trends
* Regional analysis
* Category analysis
* Other analytical visualizations

---

## Authentication

The frontend supports:

* User registration
* Login
* Logout
* Forgot password
* Password reset
* Protected application pages

The password reset flow allows users to create a **new password without requiring the old password**.

---

# 🔄 Project Workflow

The complete MetricMind workflow is:

```text
1. User asks a business question
            ↓
2. Next.js frontend sends the request
            ↓
3. FastAPI backend receives the request
            ↓
4. Backend forwards the question to AI Agent
            ↓
5. AI Agent identifies the business intent
            ↓
6. AI Agent communicates with Cube Semantic Layer
            ↓
7. Cube queries the analytical data
            ↓
8. dbt models provide transformed warehouse data
            ↓
9. PostgreSQL returns the required data
            ↓
10. Semantic Layer returns structured results
            ↓
11. AI Agent interprets the result
            ↓
12. FastAPI returns the response
            ↓
13. Next.js displays the answer/chart
```

---

# 💬 Example Natural Language Queries

MetricMind can handle business questions such as:

```text
What is the total profit?
```

```text
Show sales by region.
```

```text
Which region has the highest sales?
```

```text
Which category has the highest sales?
```

```text
Which month has the least profit?
```

```text
Show monthly revenue.
```

```text
Show the top customers.
```

```text
Compare sales and profit.
```

The AI Agent maps these questions to the appropriate analytical operations.

---

# ⚙️ Installation

## 1. Clone the Repository

```bash
git clone https://github.com/sreejagubbala/metric-mind.git
cd metric-mind
```

---

## 2. Python Environment

Create a virtual environment:

```bash
python -m venv venv
```

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

---

# 📦 Install Dependencies

## Backend

```bash
cd backend
pip install -r requirements.txt
```

---

## AI Agent

```bash
cd ../ai-agent
pip install -r requirements.txt
```

---

## Frontend

```bash
cd ../frontend
npm install
```

---

## Warehouse / dbt

Install dbt with the PostgreSQL adapter:

```bash
pip install dbt-postgres
```

Verify:

```bash
dbt --version
```

---

# 🔐 Environment Configuration

Create local `.env` files where required.

Do **not** commit passwords, API keys, database credentials, or other secrets to GitHub.

Typical configuration includes:

```text
DATABASE_URL
AI_AGENT_URL
SEMANTIC_LAYER_URL
GROQ_API_KEY
```

Example service configuration:

```text
Backend
http://localhost:8000

AI Agent
http://localhost:8001

Semantic Layer / Cube
http://localhost:4000

Frontend
http://localhost:3000
```

If port `3000` is already in use, Next.js may run on:

```text
http://localhost:3001
```

---

# 🐘 PostgreSQL Setup

Install PostgreSQL and create the MetricMind database.

Example:

```sql
CREATE DATABASE metricmind;
```

Configure the PostgreSQL connection using the project's environment configuration.

The database stores the transformed analytical data used by the dbt models and Semantic Layer.

---

# 🐳 Docker Setup

Docker can be used to run infrastructure services such as PostgreSQL and Cube.

Make sure Docker Desktop is running.

From the appropriate project directory:

```bash
docker compose up -d
```

Check running containers:

```bash
docker ps
```

Stop containers:

```bash
docker compose down
```

---

# ▶️ Running the Project

MetricMind consists of multiple services.

Start them separately.

---

## 1. Start PostgreSQL / Docker Services

Make sure PostgreSQL is running.

If using Docker:

```bash
docker compose up -d
```

---

## 2. Start the Semantic Layer

From:

```text
semantic-layer/
```

Run:

```bash
docker compose up -d
docker compose ps
```

Then start Cube according to the project's Cube configuration.

The Semantic Layer should be available at:

```text
http://localhost:4000
```

---

## 3. Start the AI Agent

From:

```text
ai-agent/
```

Run:

```bash
uvicorn app:app --reload --port 8001
```

AI Agent:

```text
http://localhost:8001
```

---

## 4. Start the FastAPI Backend

From the project root:

```bash
uvicorn backend.main:app --reload --port 8000
```

Backend:

```text
http://localhost:8000
```

---

## 5. Start the Frontend

From:

```text
frontend/
```

Run:

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

If port 3000 is unavailable, Next.js may start on:

```text
http://localhost:3001
```

---

# 🧪 Testing

## Backend Tests

From the backend directory:

```bash
pytest
```

The backend test suite validates API functionality such as:

* Health checks
* Authentication
* User APIs
* Analytics APIs
* Integration endpoints
* API responses

---

## dbt Tests

From:

```text
warehouse/metricmind_dbt/
```

Run:

```bash
dbt test
```

Run all dbt models:

```bash
dbt run
```

---

# 📚 dbt Documentation

Generate dbt documentation:

```bash
dbt docs generate
```

Start the documentation server:

```bash
dbt docs serve
```

The documentation provides information about:

* Models
* Columns
* Relationships
* Tests
* Data lineage
* Model dependencies

---

# 📊 Data Quality

MetricMind uses dbt tests to improve data reliability.

Data quality checks can validate:

* Unique records
* Non-null fields
* Referential relationships
* Valid business data
* Model integrity

This helps ensure that analytics returned by the Semantic Layer are based on validated data.

---

# 🔐 Security

MetricMind uses authentication mechanisms for protecting user functionality.

Security-related functionality includes:

* User registration
* User login
* Password hashing
* Authentication
* Protected routes
* Forgot-password functionality
* Password reset

Sensitive configuration such as:

```text
Database passwords
API keys
Secret keys
Authentication credentials
```

must be stored in environment variables and excluded from Git.

---

# 👥 Team Members

| Name    | Role                                 |
| ------- | ------------------------------------ |
| Sreeja  | Team Lead & Data Warehouse Developer |
| Venkat  | Backend & AI Agent Developer         |
| Ishita  | Frontend Developer                   |
| Vijay   | Semantic Layer Developer             |


---

# 🎯 Project Objectives

The main objectives of MetricMind are:

1. Build a reliable business analytics platform.
2. Allow users to interact with data using natural language.
3. Reduce dependency on manually written SQL queries.
4. Use a Semantic Layer to define consistent business metrics.
5. Reduce incorrect or hallucinated analytical responses.
6. Provide interactive dashboards and visualizations.
7. Implement a scalable data warehouse architecture.
8. Integrate AI with enterprise business intelligence.

---

# 🚀 Future Enhancements

Potential future improvements include:

* Real-time data ingestion
* Cloud deployment on AWS/Azure
* Advanced predictive analytics
* Machine learning-based forecasting
* Automated business reports
* Scheduled report delivery
* Advanced role-based access control
* Additional enterprise data sources
* More advanced conversational analytics
* Voice-based business queries
* Advanced anomaly detection

---

# 📚 Learning Outcomes

Through the development of MetricMind, the team gained practical experience in:

* Python
* SQL
* PostgreSQL
* Data Warehousing
* dbt
* Data Modeling
* Data Quality Testing
* Semantic Layer Architecture
* Cube.dev
* Artificial Intelligence
* Natural Language Querying
* FastAPI
* REST APIs
* Next.js
* React
* TypeScript
* Tailwind CSS
* Data Visualization
* Authentication
* Docker
* Git and GitHub
* Full-Stack Application Development

---
 # 🏢 Internship / Academic Context

MetricMind was developed as part of the:

Axlero Learning | IntelleQ Academy Internship Program

The project provided practical experience in:

Data Engineering,
Data Warehousing,
Business Intelligence,
Artificial Intelligence,
Backend Development,
Frontend Development,
Semantic Layer Design, 
Full-Stack Development

---


 #  🙏 Acknowledgement

We sincerely thank our mentors, instructors, and team members for their continuous guidance and support throughout the development of MetricMind.

The project provided valuable hands-on experience in building an end-to-end AI-powered Business Intelligence platform.

---

 #  📄 License

This project was developed for educational and internship purposes.

© 2026 MetricMind Team. All Rights Reserved.
