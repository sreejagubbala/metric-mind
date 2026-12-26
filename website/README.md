# MetricMind — hosted website

A static demo of MetricMind. It runs in the browser and needs no server or API key.

**Live:** https://metricmind-4l9r8e.freebuff.site

## What it shows

The site is a single-page workspace with a left sidebar of cards:

- **Dashboard** — total sales, profit, margin, orders and items sold, an answer preview and links to the other views.
- **Ask AI** — a question workspace that answers questions about sales, profit, orders, customers, products, regions, categories, segments, shipping, states, cities and discounts, with a chart and a short explanation.
- **Analytics** — eleven charts: sales and profit by region, sales and profit by category, orders by category, monthly sales and profit, sales by segment, top 10 customers, top 10 products, profit by discount band and sales vs profit.
- **Reports** — six findings computed from the data. Download the full report as a PDF file (findings, six main charts, and region, category and customer tables), download the report data as CSV, or print it.
- **History** — the last 50 questions asked in the workspace, saved in this browser. Ask any question again with one click, or clear the list.
- **Import / Export** — export the full dataset as CSV, export a summary as JSON, or import a CSV file. On import, the browser rebuilds the dashboard, charts, report and answers from the new rows. A reset button brings back the original dataset.
- **Stack** — the full MetricMind stack and team credits.

The answers, charts and findings use the real `datasets/processed/clean_global_superstore.csv` file. `dataset.csv` is a copy of it, used for the CSV export.

PDF reports are built in the browser with jsPDF. Chart.js and jsPDF both load from jsDelivr.

## Import rules

An imported CSV needs the columns `order_date`, `sales` and `profit`. Optional columns add detail to charts and findings: `order_id`, `quantity`, `discount`, `region`, `category`, `sub_category`, `segment`, `ship_mode`, `state`, `city`, `customer_id`, `customer_name`, `product_id`, `product_name`.

- Column names are matched without case or spaces (`Sub-Category` works as `sub_category`).
- Dates are read as month/day/year, or as `YYYY-MM-DD`. Days above 12 are read as day-first.
- Discounts can be decimals (`0.2`), numbers (`20`) or percent text (`20%`).
- The imported file stays on the device. To put a new dataset on the site for all visitors, replace `dataset.csv` and run `build_data.py` again.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Workspace shell, sidebar and views |
| `styles.css` | Styles, responsive layout and print styles |
| `app.js` | Views, charts, answers, findings, history, PDF report, CSV report, import/export |
| `data.js` | Generated data (summary, groups, monthly, top lists, discount bands, sample) |
| `dataset.csv` | Copy of the cleaned dataset, served for CSV export |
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
- History uses browser local storage. It is not sent to a server.
- Imported data lives only in the open page. Reloading the page brings back the original dataset.
- The PDF report draws six main charts with Chart.js as images: sales by region, sales by category, monthly sales and profit, profit by category, sales by segment and profit by discount band. If the chart library does not load, those charts are left out of the PDF.
- The full stack (PostgreSQL, dbt, Cube.dev, FastAPI backend and Python AI agent) lives in the rest of the repository and runs locally.
- Amounts are in US dollars, the currency of the Global Superstore dataset.
