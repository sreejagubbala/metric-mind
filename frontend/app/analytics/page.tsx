"use client";

import { useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";


// ============================================================
// TYPES
// ============================================================

interface RegionData {
  Region?: string;
  region?: string;
  sales: number;
}

interface RegionProfitData {
  Region?: string;
  region?: string;
  profit: number;
}

interface CategoryData {
  Category?: string;
  category?: string;
  sales: number;
}

interface CategoryOrdersData {
  Category?: string;
  category?: string;
  orders: number;
}

interface MonthlyRevenueData {
  month: string;
  revenue: number;
}

interface SalesProfitData {
  sales: number;
  profit: number;
}

interface DiscountProfitData {
  discount: number;
  profit: number;
}

interface QuantitySalesData {
  quantity: number;
  sales: number;
}


// ============================================================
// API URL
// ============================================================

const API_URL = "http://localhost:8000";


// ============================================================
// PAGE
// ============================================================

export default function AnalyticsPage() {

  const [regionSales, setRegionSales] = useState<RegionData[]>([]);
  const [regionProfit, setRegionProfit] =
    useState<RegionProfitData[]>([]);

  const [categorySales, setCategorySales] =
    useState<CategoryData[]>([]);

  const [categoryOrders, setCategoryOrders] =
    useState<CategoryOrdersData[]>([]);

  const [monthlyRevenue, setMonthlyRevenue] =
    useState<MonthlyRevenueData[]>([]);

  const [salesProfit, setSalesProfit] =
    useState<SalesProfitData[]>([]);

  const [discountProfit, setDiscountProfit] =
    useState<DiscountProfitData[]>([]);

  const [quantitySales, setQuantitySales] =
    useState<QuantitySalesData[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // ==========================================================
  // LOAD ANALYTICS
  // ==========================================================

  async function loadAnalytics() {

    setLoading(true);
    setError("");

    try {

      const requests = await Promise.all([
        fetch(`${API_URL}/analytics/regions`),
        fetch(`${API_URL}/analytics/region-profit`),
        fetch(`${API_URL}/analytics/categories`),
        fetch(`${API_URL}/analytics/category-orders`),
        fetch(`${API_URL}/analytics/monthly-revenue`),
        fetch(`${API_URL}/analytics/sales-vs-profit`),
        fetch(`${API_URL}/analytics/discount-vs-profit`),
        fetch(`${API_URL}/analytics/quantity-vs-sales`),
      ]);


      // Check all responses

      for (const response of requests) {

        if (!response.ok) {

          throw new Error(
            `${response.status} ${response.statusText}`
          );

        }
      }


      const [
        regionSalesData,
        regionProfitData,
        categorySalesData,
        categoryOrdersData,
        monthlyRevenueData,
        salesProfitData,
        discountProfitData,
        quantitySalesData,
      ] = await Promise.all(
        requests.map(
          (response) => response.json()
        )
      );


      setRegionSales(
        Array.isArray(regionSalesData)
          ? regionSalesData
          : []
      );

      setRegionProfit(
        Array.isArray(regionProfitData)
          ? regionProfitData
          : []
      );

      setCategorySales(
        Array.isArray(categorySalesData)
          ? categorySalesData
          : []
      );

      setCategoryOrders(
        Array.isArray(categoryOrdersData)
          ? categoryOrdersData
          : []
      );

      setMonthlyRevenue(
        Array.isArray(monthlyRevenueData)
          ? monthlyRevenueData
          : []
      );

      setSalesProfit(
        Array.isArray(salesProfitData)
          ? salesProfitData
          : []
      );

      setDiscountProfit(
        Array.isArray(discountProfitData)
          ? discountProfitData
          : []
      );

      setQuantitySales(
        Array.isArray(quantitySalesData)
          ? quantitySalesData
          : []
      );

    } catch (err) {

      console.error(
        "Analytics loading error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load analytics data."
      );

    } finally {

      setLoading(false);
    }
  }


  useEffect(() => {
    loadAnalytics();
  }, []);


  // ==========================================================
  // PIE COLORS
  // ==========================================================

  const pieColors = [
    "#2563eb",
    "#16a34a",
    "#f97316",
    "#9333ea",
    "#dc2626",
  ];


  // ==========================================================
  // RENDER
  // ==========================================================

  return (

    <main style={styles.page}>

      {/* ======================================================
          HEADER
      ====================================================== */}

      <header style={styles.header}>

        <div>

          <h1 style={styles.headerTitle}>
            MetricMind Analytics
          </h1>

        </div>

        <div style={styles.headerRight}>

          <span>
            🔔 Notifications
          </span>

          <span>
            👤 Admin
          </span>

          <button
            style={styles.logoutButton}
            onClick={() => {
              localStorage.removeItem(
                "access_token"
              );

              window.location.href = "/login";
            }}
          >
            Logout
          </button>

        </div>

      </header>


      {/* ======================================================
          LAYOUT
      ====================================================== */}

      <div style={styles.layout}>


        {/* ====================================================
            SIDEBAR
        ==================================================== */}

        <aside style={styles.sidebar}>

          <h2 style={styles.logo}>
            MetricMind
          </h2>

          <nav>

            <a
              href="/"
              style={styles.navItem}
            >
              Home
            </a>

            <a
              href="/chat"
              style={styles.navItem}
            >
              Chat
            </a>

            <a
              href="/dashboard"
              style={styles.navItem}
            >
              Dashboard
            </a>

            <a
              href="/analytics"
              style={{
                ...styles.navItem,
                ...styles.activeNav,
              }}
            >
              Analytics
            </a>

            <a
              href="/records"
              style={styles.navItem}
            >
              Records
            </a>

            <a
              href="/settings"
              style={styles.navItem}
            >
              ⚙ Settings
            </a>

          </nav>

        </aside>


        {/* ====================================================
            MAIN CONTENT
        ==================================================== */}

        <section style={styles.content}>

          <div style={styles.pageHeading}>

            <div>

              <h2 style={styles.mainTitle}>
                Business Analytics
              </h2>

              <p style={styles.description}>
                View all your business performance
                metrics in one place.
              </p>

            </div>

            <button
              style={styles.refreshButton}
              onClick={loadAnalytics}
            >
              ↻ Refresh
            </button>

          </div>


          {/* ==================================================
              ERROR
          ================================================== */}

          {error && (

            <div style={styles.errorBox}>

              <strong>
                Unable to load analytics
              </strong>

              <span>
                {error}
              </span>

            </div>

          )}


          {/* ==================================================
              LOADING
          ================================================== */}

          {loading ? (

            <div style={styles.loading}>
              Loading analytics...
            </div>

          ) : (

            <div style={styles.grid}>


              {/* =================================================
                  SALES BY REGION
              ================================================= */}

              <ChartCard
                title="Sales by Region"
                subtitle="Total sales across regions"
              >

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <BarChart
                    data={regionSales}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                    />

                    <XAxis
                      dataKey="Region"
                    />

                    <YAxis />

                    <Tooltip />

                    <Legend />

                    <Bar
                      dataKey="sales"
                      name="Sales"
                      fill="#2563eb"
                    />

                  </BarChart>

                </ResponsiveContainer>

              </ChartCard>


              {/* =================================================
                  PROFIT BY REGION
              ================================================= */}

              <ChartCard
                title="Profit by Region"
                subtitle="Total profit across regions"
              >

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <BarChart
                    data={regionProfit}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                    />

                    <XAxis
                      dataKey="Region"
                    />

                    <YAxis />

                    <Tooltip />

                    <Legend />

                    <Bar
                      dataKey="profit"
                      name="Profit"
                      fill="#16a34a"
                    />

                  </BarChart>

                </ResponsiveContainer>

              </ChartCard>


              {/* =================================================
                  SALES BY CATEGORY
              ================================================= */}

              <ChartCard
                title="Sales by Category"
                subtitle="Category-wise sales performance"
              >

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <BarChart
                    data={categorySales}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                    />

                    <XAxis
                      dataKey="Category"
                    />

                    <YAxis />

                    <Tooltip />

                    <Legend />

                    <Bar
                      dataKey="sales"
                      name="Sales"
                      fill="#7c3aed"
                    />

                  </BarChart>

                </ResponsiveContainer>

              </ChartCard>


              {/* =================================================
                  ORDERS BY CATEGORY
              ================================================= */}

              <ChartCard
                title="Orders by Category"
                subtitle="Number of orders by category"
              >

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <BarChart
                    data={categoryOrders}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                    />

                    <XAxis
                      dataKey="Category"
                    />

                    <YAxis />

                    <Tooltip />

                    <Legend />

                    <Bar
                      dataKey="orders"
                      name="Orders"
                      fill="#f97316"
                    />

                  </BarChart>

                </ResponsiveContainer>

              </ChartCard>


              {/* =================================================
                  MONTHLY REVENUE
              ================================================= */}

              <ChartCard
                title="Monthly Revenue"
                subtitle="Revenue trend over time"
                wide
              >

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <LineChart
                    data={monthlyRevenue}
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
                      dot={false}
                    />

                  </LineChart>

                </ResponsiveContainer>

              </ChartCard>


              {/* =================================================
                  SALES DISTRIBUTION
              ================================================= */}

              <ChartCard
                title="Sales Distribution"
                subtitle="Sales share by category"
              >

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <PieChart>

                    <Pie
                      data={categorySales}
                      dataKey="sales"
                      nameKey="Category"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >

                      {categorySales.map(
                        (_, index) => (

                          <Cell
                            key={index}
                            fill={
                              pieColors[
                                index %
                                pieColors.length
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


              {/* =================================================
                  SALES VS PROFIT
              ================================================= */}

              <ChartCard
                title="Sales vs Profit"
                subtitle="Relationship between sales and profit"
              >

                <ResponsiveContainer
                  width="100%"
                  height="100%"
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
                      data={salesProfit}
                      fill="#2563eb"
                    />

                  </ScatterChart>

                </ResponsiveContainer>

              </ChartCard>


              {/* =================================================
                  DISCOUNT VS PROFIT
              ================================================= */}

              <ChartCard
                title="Discount vs Profit"
                subtitle="Relationship between discount and profit"
              >

                <ResponsiveContainer
                  width="100%"
                  height="100%"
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
                      data={discountProfit}
                      fill="#dc2626"
                    />

                  </ScatterChart>

                </ResponsiveContainer>

              </ChartCard>


              {/* =================================================
                  QUANTITY VS SALES
              ================================================= */}

              <ChartCard
                title="Quantity vs Sales"
                subtitle="Relationship between quantity and sales"
              >

                <ResponsiveContainer
                  width="100%"
                  height="100%"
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
                      data={quantitySales}
                      fill="#9333ea"
                    />

                  </ScatterChart>

                </ResponsiveContainer>

              </ChartCard>


            </div>

          )}

        </section>

      </div>

    </main>
  );
}


// ============================================================
// CHART CARD
// ============================================================

function ChartCard({
  title,
  subtitle,
  children,
  wide = false,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  wide?: boolean;
}) {

  return (

    <div
      style={{
        ...styles.chartCard,
        ...(wide
          ? styles.wideCard
          : {}),
      }}
    >

      <div style={styles.chartHeader}>

        <h3 style={styles.chartTitle}>
          {title}
        </h3>

        <p style={styles.chartSubtitle}>
          {subtitle}
        </p>

      </div>

      <div style={styles.chartArea}>
        {children}
      </div>

    </div>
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
    fontFamily:
      "Arial, Helvetica, sans-serif",
  },

  header: {
    height: "64px",
    background: "#ffffff",
    borderBottom:
      "1px solid #e5e7eb",
    display: "flex",
    alignItems: "center",
    justifyContent:
      "space-between",
    padding:
      "0 24px",
    marginLeft: "135px",
  },

  headerTitle: {
    margin: 0,
    fontSize: "18px",
    color: "#172033",
  },

  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    fontSize: "13px",
    color: "#172033",
  },

  logoutButton: {
    border: "none",
    background: "#172033",
    color: "#ffffff",
    padding: "7px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  layout: {
    display: "flex",
  },

  sidebar: {
    width: "135px",
    minHeight: "calc(100vh - 64px)",
    background: "#1e293b",
    position: "fixed",
    left: 0,
    top: 0,
    paddingTop: "18px",
  },

  logo: {
    color: "#ffffff",
    fontSize: "18px",
    margin:
      "0 14px 28px",
  },

  navItem: {
    display: "block",
    color: "#ffffff",
    textDecoration: "none",
    padding:
      "11px 14px",
    fontSize: "12px",
    marginBottom: "3px",
  },

  activeNav: {
    background: "#2563eb",
    borderRadius: "5px",
    margin:
      "0 8px 3px",
    padding:
      "11px 6px",
  },

  content: {
    marginLeft: "135px",
    width: "calc(100% - 135px)",
    padding: "20px",
  },

  pageHeading: {
    display: "flex",
    alignItems: "center",
    justifyContent:
      "space-between",
    marginBottom: "15px",
  },

  mainTitle: {
    margin: 0,
    fontSize: "24px",
    color: "#172033",
  },

  description: {
    margin:
      "5px 0 0",
    fontSize: "12px",
    color: "#64748b",
  },

  refreshButton: {
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    padding:
      "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: 600,
  },

  errorBox: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    background: "#fff1f2",
    border:
      "1px solid #fecdd3",
    color: "#be123c",
    padding: "10px 14px",
    borderRadius: "6px",
    marginBottom: "12px",
    fontSize: "12px",
  },

  loading: {
    background: "#ffffff",
    padding: "50px",
    textAlign: "center",
    borderRadius: "10px",
    color: "#64748b",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(2, minmax(0, 1fr))",
    gap: "12px",
  },

  chartCard: {
    background: "#ffffff",
    border:
      "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "12px",
    minHeight: "300px",
    boxShadow:
      "0 2px 8px rgba(0,0,0,0.04)",
  },

  wideCard: {
    gridColumn: "1 / -1",
  },

  chartHeader: {
    marginBottom: "8px",
  },

  chartTitle: {
    margin: 0,
    fontSize: "14px",
    color: "#172033",
  },

  chartSubtitle: {
    margin:
      "3px 0 0",
    fontSize: "10px",
    color: "#64748b",
  },

  chartArea: {
    width: "100%",
    height: "240px",
  },
};