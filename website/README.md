# MetricMind — hosted website

A static demo of MetricMind. It runs in the browser and needs no server or API key.

**Live:** https://metricmind-4l9r8e.freebuff.site

## What it shows

- **Overview** — total sales, profit, margin, orders and items sold.
- **Ask MetricMind** — a question box that answers questions about sales, profit, orders, customers, products, regions, categories, segments, shipping, states, cities and discounts, with a chart and a short explanation.
- **Analytics** — eleven charts: sales and profit by region, sales and profit by category, orders by category, monthly sales and profit, sales by segment, top 10 customers, top 10 products, profit by discount band and sales vs profit.
- **Report** — six findings computed from the data.
- **How it works** — the full MetricMind stack and team credits.

The answers, charts and findings use the real `datasets/processed/clean_global_superstore.csv` file.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure |
| `styles.css` | Styles |
| `app.js` | Formatting, charts, question matching, findings |
| `data.js` | Generated data (summary, groups, monthly, top lists, discount bands, sample) |
| `build_data.py` | Rebuilds `data.js` from the processed dataset |

## Rebuild the data

From the repository root:

```bash
pip install pandas
python website/build_data.py
```

## Deploy

The site is hosted on Freebuff Sites. The manifest is [`deploy.json`](../deploy.json) in the repository root and the worker is [`deploy/worker.js`](../deploy/worker.js). To deploy from another host, upload the files in this folder as a static site.

## Limits

- This demo answers a fixed set of business question patterns. It does not call an LLM.
- The full stack (PostgreSQL, dbt, Cube.dev, FastAPI backend and Python AI agent) lives in the rest of the repository and runs locally.
- Amounts are in US dollars, the currency of the Global Superstore dataset.
