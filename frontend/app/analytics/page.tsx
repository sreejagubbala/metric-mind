"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";


interface AnalyticsData {

  summary?: {
    total_sales: number;
    total_profit: number;
    total_orders: number;
    total_quantity: number;
    margin: number;
  };

  sales_distribution: {
    category: string;
    sales: number;
  }[];

  region_sales: {
    region: string;
    sales: number;
  }[];

  region_profit: {
    region: string;
    profit: number;
  }[];

  category_sales: {
    category: string;
    sales: number;
  }[];

  category_orders: {
    category: string;
    orders: number;
  }[];

  monthly_revenue: {
    month: string;
    revenue: number;
  }[];

  sales_vs_profit: {
    sales: number;
    profit: number;
  }[];

  discount_vs_profit: {
    discount: number;
    profit: number;
  }[];

  quantity_vs_sales: {
    quantity: number;
    sales: number;
  }[];
}


const PIE_COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#dc2626",
  "#7c3aed",
];


export default function AnalyticsPage() {

  const [data, setData] =
    useState<AnalyticsData | null>(
      null
    );

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  // ==========================================================
  // LOAD ALL ANALYTICS
  // ==========================================================

  useEffect(() => {

    async function loadAnalytics() {

      try {

        setLoading(true);
        setError("");

        const token =
          localStorage.getItem(
            "access_token"
          );

        const response =
          await fetch(
            "http://localhost:8000/analytics/all",
            {
              method: "GET",

              headers: {
                ...(token
                  ? {
                      Authorization:
                        `Bearer ${token}`,
                    }
                  : {}),
              },

              cache: "no-store",
            }
          );


        if (!response.ok) {

          const errorData =
            await response
              .json()
              .catch(() => ({}));

          throw new Error(
            errorData.detail ||
              `Request failed: ${response.status}`
          );
        }


        const result =
          await response.json();

        setData(result);

      } catch (err) {

        console.error(
          "Analytics error:",
          err
        );

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load analytics."
        );

      } finally {

        setLoading(false);
      }
    }


    loadAnalytics();

  }, []);


  // ==========================================================
  // LOADING
  // ==========================================================

  if (loading) {

    return (
      <main style={styles.page}>

        <div style={styles.loadingBox}>

          <div style={styles.spinner} />

          <h2>
            Loading Analytics...
          </h2>

          <p>
            Preparing your business insights.
          </p>

        </div>

      </main>
    );
  }


  // ==========================================================
  // ERROR
  // ==========================================================

  if (error) {

    return (
      <main style={styles.page}>

        <div style={styles.errorBox}>

          <h2>
            Unable to load analytics
          </h2>

          <p>
            {error}
          </p>

          <button
            style={styles.retryButton}
            onClick={() =>
              window.location.reload()
            }
          >
            Retry
          </button>

        </div>

      </main>
    );
  }


  if (!data) {
    return null;
  }


  const summary =
    data.summary || {
      total_sales: 0,
      total_profit: 0,
      total_orders: 0,
      total_quantity: 0,
      margin: 0,
    };


  // ==========================================================
  // PAGE
  // ==========================================================

  return (

    <main style={styles.page}>

      <div style={styles.container}>

        {/* ================================================== */}
        {/* HEADER */}
        {/* ================================================== */}

        <div style={styles.header}>

          <div>

            <h1 style={styles.title}>
              Analytics
            </h1>

            <p style={styles.subtitle}>
              Complete view of your business
              performance
            </p>

          </div>

          <button
            style={styles.dashboardButton}
            onClick={() => {
              window.location.href =
                "/dashboard";
            }}
          >
            Dashboard
          </button>

        </div>


        {/* ================================================== */}
        {/* SUMMARY */}
        {/* ================================================== */}

        <section>

          <h2 style={styles.sectionTitle}>
            Business Summary
          </h2>

          <div style={styles.cards}>

            <MetricCard
              title="Total Sales"
              value={`$${summary.total_sales.toLocaleString(
                undefined,
                {
                  maximumFractionDigits: 2,
                }
              )}`}
            />

            <MetricCard
              title="Total Profit"
              value={`$${summary.total_profit.toLocaleString(
                undefined,
                {
                  maximumFractionDigits: 2,
                }
              )}`}
            />

            <MetricCard
              title="Total Orders"
              value={summary.total_orders.toLocaleString()}
            />

            <MetricCard
              title="Total Quantity"
              value={summary.total_quantity.toLocaleString()}
            />

            <MetricCard
              title="Profit Margin"
              value={`${summary.margin.toFixed(
                2
              )}%`}
            />

          </div>

        </section>


        {/* ================================================== */}
        {/* SALES DISTRIBUTION */}
        {/* ================================================== */}

        <ChartCard
          title="Sales Distribution"
          subtitle="Sales contribution by category"
        >

          <ResponsiveContainer
            width="100%"
            height={350}
          >

            <PieChart>

              <Pie
                data={
                  data.sales_distribution
                }
                dataKey="sales"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={120}
                label
              >

                {data.sales_distribution.map(
                  (_, index) => (

                    <Cell
                      key={index}
                      fill={
                        PIE_COLORS[
                          index %
                            PIE_COLORS.length
                        ]
                      }
                    />

                  )
                )}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </ChartCard>


        {/* ================================================== */}
        {/* REGION CHARTS */}
        {/* ================================================== */}

        <div style={styles.twoColumns}>

          <ChartCard
            title="Sales by Region"
            subtitle="Regional sales performance"
          >

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <BarChart
                data={data.region_sales}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="region"
                />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="sales"
                  name="Sales"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </ChartCard>


          <ChartCard
            title="Profit by Region"
            subtitle="Regional profit performance"
          >

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <BarChart
                data={data.region_profit}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="region"
                />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="profit"
                  name="Profit"
                  fill="#16a34a"
                  radius={[6, 6, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </ChartCard>

        </div>


        {/* ================================================== */}
        {/* CATEGORY CHARTS */}
        {/* ================================================== */}

        <div style={styles.twoColumns}>

          <ChartCard
            title="Sales by Category"
            subtitle="Category-wise sales"
          >

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <BarChart
                data={data.category_sales}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="category"
                />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="sales"
                  name="Sales"
                  fill="#7c3aed"
                  radius={[6, 6, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </ChartCard>


          <ChartCard
            title="Orders by Category"
            subtitle="Number of orders by category"
          >

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <BarChart
                data={data.category_orders}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="category"
                />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="orders"
                  name="Orders"
                  fill="#f59e0b"
                  radius={[6, 6, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </ChartCard>

        </div>


        {/* ================================================== */}
        {/* MONTHLY REVENUE */}
        {/* ================================================== */}

        <ChartCard
          title="Monthly Revenue"
          subtitle="Revenue trend over time"
        >

          <ResponsiveContainer
            width="100%"
            height={400}
          >

            <LineChart
              data={data.monthly_revenue}
            >

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="month"
              />

              <YAxis />

              <Tooltip />

              <Legend />

              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 4 }}
              />

            </LineChart>

          </ResponsiveContainer>

        </ChartCard>


        {/* ================================================== */}
        {/* SCATTER CHARTS */}
        {/* ================================================== */}

        <div style={styles.twoColumns}>

          <ChartCard
            title="Sales vs Profit"
            subtitle="Relationship between sales and profit"
          >

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <ScatterChart>

                <CartesianGrid />

                <XAxis
                  type="number"
                  dataKey="sales"
                  name="Sales"
                />

                <YAxis
                  type="number"
                  dataKey="profit"
                  name="Profit"
                />

                <Tooltip
                  cursor={{
                    strokeDasharray:
                      "3 3",
                  }}
                />

                <Legend />

                <Scatter
                  name="Sales vs Profit"
                  data={
                    data.sales_vs_profit
                  }
                  fill="#2563eb"
                />

              </ScatterChart>

            </ResponsiveContainer>

          </ChartCard>


          <ChartCard
            title="Discount vs Profit"
            subtitle="Impact of discount on profit"
          >

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <ScatterChart>

                <CartesianGrid />

                <XAxis
                  type="number"
                  dataKey="discount"
                  name="Discount"
                />

                <YAxis
                  type="number"
                  dataKey="profit"
                  name="Profit"
                />

                <Tooltip />

                <Legend />

                <Scatter
                  name="Discount vs Profit"
                  data={
                    data.discount_vs_profit
                  }
                  fill="#dc2626"
                />

              </ScatterChart>

            </ResponsiveContainer>

          </ChartCard>

        </div>


        <ChartCard
          title="Quantity vs Sales"
          subtitle="Relationship between quantity and sales"
        >

          <ResponsiveContainer
            width="100%"
            height={400}
          >

            <ScatterChart>

              <CartesianGrid />

              <XAxis
                type="number"
                dataKey="quantity"
                name="Quantity"
              />

              <YAxis
                type="number"
                dataKey="sales"
                name="Sales"
              />

              <Tooltip />

              <Legend />

              <Scatter
                name="Quantity vs Sales"
                data={
                  data.quantity_vs_sales
                }
                fill="#16a34a"
              />

            </ScatterChart>

          </ResponsiveContainer>

        </ChartCard>


      </div>

    </main>
  );
}


// ============================================================
// METRIC CARD
// ============================================================

function MetricCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {

  return (

    <div style={styles.metricCard}>

      <p style={styles.metricTitle}>
        {title}
      </p>

      <h3 style={styles.metricValue}>
        {value}
      </h3>

    </div>
  );
}


// ============================================================
// CHART CARD
// ============================================================

function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {

  return (

    <section style={styles.chartCard}>

      <div style={styles.chartHeader}>

        <div>

          <h2 style={styles.chartTitle}>
            {title}
          </h2>

          <p style={styles.chartSubtitle}>
            {subtitle}
          </p>

        </div>

      </div>

      {children}

    </section>
  );
}


// ============================================================
// STYLES
// ============================================================

const styles: {
  [key: string]: React.CSSProperties;
} = {

  page: {
    minHeight: "100vh",
    background: "#f4f7fb",
    padding: "30px 20px",
    fontFamily:
      "Arial, Helvetica, sans-serif",
  },

  container: {
    maxWidth: "1250px",
    margin: "0 auto",
  },

  header: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },

  title: {
    margin: 0,
    fontSize: "32px",
    fontWeight: 700,
    color: "#172033",
  },

  subtitle: {
    margin:
      "7px 0 0",
    color: "#718096",
    fontSize: "15px",
  },

  dashboardButton: {
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    padding:
      "11px 20px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
  },

  sectionTitle: {
    fontSize: "21px",
    color: "#172033",
    margin:
      "0 0 16px",
  },

  cards: {
    display: "grid",
    gridTemplateColumns:
      "repeat(5, 1fr)",
    gap: "16px",
    marginBottom: "28px",
  },

  metricCard: {
    background: "#ffffff",
    border:
      "1px solid #e5eaf0",
    borderRadius: "12px",
    padding: "20px",
    boxShadow:
      "0 4px 15px rgba(0,0,0,0.04)",
  },

  metricTitle: {
    margin: 0,
    color: "#718096",
    fontSize: "13px",
  },

  metricValue: {
    margin:
      "10px 0 0",
    color: "#172033",
    fontSize: "22px",
    fontWeight: 700,
  },

  twoColumns: {
    display: "grid",
    gridTemplateColumns:
      "repeat(2, minmax(0, 1fr))",
    gap: "20px",
    marginBottom: "20px",
  },

  chartCard: {
    background: "#ffffff",
    border:
      "1px solid #e5eaf0",
    borderRadius: "14px",
    padding: "20px",
    marginBottom: "20px",
    boxShadow:
      "0 4px 15px rgba(0,0,0,0.04)",
  },

  chartHeader: {
    marginBottom: "12px",
  },

  chartTitle: {
    margin: 0,
    fontSize: "18px",
    fontWeight: 700,
    color: "#172033",
  },

  chartSubtitle: {
    margin:
      "5px 0 0",
    fontSize: "13px",
    color: "#718096",
  },

  loadingBox: {
    minHeight: "80vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "#172033",
  },

  spinner: {
    width: "35px",
    height: "35px",
    border:
      "4px solid #e5eaf0",
    borderTop:
      "4px solid #2563eb",
    borderRadius: "50%",
    marginBottom: "18px",
    animation:
      "spin 1s linear infinite",
  },

  errorBox: {
    maxWidth: "600px",
    margin: "100px auto",
    padding: "30px",
    background: "#ffffff",
    borderRadius: "12px",
    textAlign: "center",
    border:
      "1px solid #fecaca",
  },

  retryButton: {
    marginTop: "15px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    padding:
      "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};