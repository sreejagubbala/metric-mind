# MetricMind — Semantic Layer

## 1. Overview

The MetricMind semantic layer provides a consistent business definition of analytics metrics and dimensions.

The project uses **Cube** as the semantic layer.

Cube sits between the warehouse and the AI agent:

```text
PostgreSQL
    ↓
dbt
    ↓
Cube Semantic Layer
    ↓
AI Agent
```

## 2. Why a Semantic Layer?

A traditional LLM can generate incorrect SQL or misunderstand business terminology.

MetricMind reduces this problem by defining metrics and dimensions centrally.

Examples include:

- Sales
- Profit
- Orders
- Revenue
- Region
- Category
- Month
- Product
- Customer

The AI agent does not need to directly interpret raw database columns for every question.

## 3. Cube

Cube exposes analytical data through APIs.

The local Cube service runs on:

```text
http://localhost:4000
```

The Cube API can expose metadata and query results.

Example metadata endpoint:

```text
/cubejs-api/v1/meta
```

## 4. Cube Configuration

The semantic layer contains Cube configuration files.

Typical structure:

```text
semantic-layer/
├── model/
│   └── cubes/
│       └── sales.yml
├── node_modules/
├── warehouse/
├── logs/
│
├── .env
├── .gitignore
├── cube.js
├── docker-compose.yml
├── package.json
└── package-lock.json
```

The exact schema location may vary depending on the current implementation.

## 5. Semantic Models

The project contains semantic definitions for sales analytics.

A semantic model defines:

### Measures

Examples:

```text
Total Sales
Total Profit
Total Orders
Revenue
```

### Dimensions

Examples:

```text
Region
Category
Sub-Category
Product
Month
Year
Country
```

This allows analytical questions to be translated into structured queries.

## 6. Example Questions

MetricMind can process questions such as:

```text
What is the total sales?
```

```text
What is the total profit?
```

```text
Show sales by region.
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

The AI agent maps these questions to supported semantic queries.

## 7. Semantic Client

The AI agent communicates with Cube through a semantic client.

The general workflow is:

```text
User Question
     ↓
AI Agent
     ↓
Query Classification
     ↓
Semantic Client
     ↓
Cube API
     ↓
PostgreSQL/dbt
     ↓
Analytics Result
```

## 8. Docker

Cube can be started through Docker Compose.

Typical command:

```bash
docker compose up -d
```

Check services:

```bash
docker compose ps
```

View Cube logs:

```bash
docker compose logs cube
```

## 9. Verification

Open:

```text
http://localhost:4000/cubejs-api/v1/meta
```

A successful response should contain the available Cube metadata.

This confirms that the semantic layer is running and exposing the analytical model.

## 10. Benefits

The semantic layer provides:

- Centralized metric definitions
- Consistent business terminology
- Reduced hallucination risk
- Reusable analytics logic
- Easier AI-agent integration
- Separation between data and application logic

## 11. Summary

Cube acts as the trusted analytics interface between MetricMind's warehouse and AI agent.

Instead of allowing the LLM to freely query raw database tables, MetricMind routes supported business questions through the semantic layer.
