# MetricMind — AI Agent

## 1. Overview

The MetricMind AI Agent converts natural-language business questions into structured analytics requests.

It is responsible for understanding questions such as:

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

The AI agent communicates with the semantic layer rather than directly relying on unrestricted database queries.

## 2. Technology

The AI agent is implemented in Python and exposes a FastAPI service.

Default local service:

```text
http://localhost:8001
```

## 3. Structure

Typical structure:

```text
ai-agent/
├── app.py
├── config.py
├── llm.py
├── prompts.py
├── semantic_client.py
├── tools.py
├── agents/
│   ├── query_agent.py
│   ├── reasoning_agent.py
│   └── visualization_agent.py
├── memory/
│   └── chat_history.json
└── requirements.txt
```

## 4. Main Components

### Query Agent

The Query Agent classifies the user's question.

It determines the type of analytics operation required.

Examples:

```text
total sales
total profit
sales by region
sales by category
monthly revenue
highest sales category
least profit month
```

### Reasoning Agent

The reasoning agent coordinates the question interpretation and tool execution.

### Visualization Agent

The visualization agent prepares information required by the frontend to render charts when appropriate.

### Semantic Client

The semantic client communicates with Cube.

It is responsible for sending structured analytics requests to the semantic layer.

## 5. Query Flow

The complete flow is:

```text
User
 ↓
Chat Page
 ↓
Backend
 ↓
AI Agent /ask
 ↓
Query Classification
 ↓
Reasoning Agent
 ↓
Analytics Tool
 ↓
Semantic Client
 ↓
Cube
 ↓
PostgreSQL
 ↓
Analytics Result
 ↓
AI Agent
 ↓
Backend
 ↓
Frontend
```

## 6. `/ask` Endpoint

The AI agent provides an `/ask` endpoint for natural-language questions.

The backend sends the user's question to the AI agent.

The AI agent processes the question and returns an analytics response.

## 7. Semantic Queries

The AI agent uses supported semantic operations rather than allowing arbitrary unrestricted SQL generation.

Examples of tool-level operations include:

```text
sales_by_region
monthly_revenue
```

Other tools can be added as the semantic model grows.

## 8. Supported Analytics

The current system supports business questions involving:

- Sales
- Profit
- Orders
- Revenue
- Regions
- Categories
- Sub-categories
- Months
- Comparative analytics
- Highest/lowest values

## 9. Visualization

When a question requires a chart, the AI agent can return visualization information to the frontend.

The frontend then renders the result using its chart component.

Example:

```text
User: Show sales by region
        ↓
AI Agent
        ↓
Regional sales data
        ↓
Visualization information
        ↓
Frontend chart
```

## 10. Configuration

The AI agent uses environment/configuration values to locate the semantic layer and other services.

Example:

```env
SEMANTIC_LAYER_URL=http://localhost:4000
```

The actual configuration should remain in environment variables or configuration files rather than being hard-coded for production.

## 11. Running the AI Agent

From the `ai-agent` directory, activate its virtual environment if configured and run:

```bash
uvicorn app:app --reload --port 8001
```

The service should then be available at:

```text
http://localhost:8001
```

## 12. Design Goal

The AI agent is designed to reduce analytics hallucination by combining:

- Natural-language understanding
- Query classification
- Controlled analytics tools
- Semantic-layer queries
- Structured responses
- Visualization support

## 13. Summary

The AI agent is the intelligence layer of MetricMind. It translates natural-language business questions into controlled semantic analytics operations and returns understandable results to the frontend.
