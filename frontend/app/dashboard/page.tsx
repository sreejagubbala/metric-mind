"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "../../components/DashboardLayout";

interface DashboardData {
  totalSales: number;
  totalProfit: number;
  totalOrders: number;
  totalQuantity: number;
  profitMargin: number;
}

export default function DashboardPage() {
  const router = useRouter();

  const [data, setData] = useState<DashboardData>({
    totalSales: 2297201,
    totalProfit: 286397,
    totalOrders: 5009,
    totalQuantity: 37873,
    profitMargin: 12.47,
  });

  const [loading, setLoading] = useState(false);

  function formatCurrency(value: number) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  }

  async function loadDashboard() {
    try {
      setLoading(true);

      /*
       * Connect your backend summary API here later.
       *
       * Example:
       *
       * const response = await fetch(
       *   "http://localhost:8000/analytics/summary"
       * );
       *
       * if (response.ok) {
       *   const result = await response.json();
       *
       *   setData({
       *     totalSales: result.total_sales,
       *     totalProfit: result.total_profit,
       *     totalOrders: result.total_orders,
       *     totalQuantity: result.total_quantity,
       *     profitMargin: result.profit_margin,
       *   });
       * }
       */

      await new Promise((resolve) => setTimeout(resolve, 300));
    } catch (error) {
      console.error("Dashboard loading error:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <DashboardLayout title="MetricMind Dashboard">
      {/* DASHBOARD INTRO */}
      <div style={styles.intro}>
        <div>
          <h2 style={styles.heading}>
            Business Dashboard
          </h2>

          <p style={styles.subtitle}>
            Welcome back! Here's your business overview.
          </p>
        </div>

        <div style={styles.actionButtons}>
          <button
            type="button"
            onClick={loadDashboard}
            style={styles.refreshButton}
          >
            ↻ {loading ? "Refreshing..." : "Refresh"}
          </button>

          <button
            type="button"
            onClick={() => router.push("/analytics")}
            style={styles.analyticsButton}
          >
            View Analytics →
          </button>
        </div>
      </div>

      {/* KPI CARDS */}
      <div style={styles.kpiGrid}>
        {/* SALES */}
        <div style={styles.kpiCard}>
          <div style={styles.kpiTop}>
            <span style={styles.kpiLabel}>
              Total Sales
            </span>

            <span
              style={{
                ...styles.kpiIcon,
                background: "#eff6ff",
                color: "#2563eb",
              }}
            >
              ₹
            </span>
          </div>

          <div style={styles.kpiValue}>
            {formatCurrency(data.totalSales)}
          </div>

          <div style={styles.kpiDescription}>
            Overall sales
          </div>
        </div>

        {/* PROFIT */}
        <div style={styles.kpiCard}>
          <div style={styles.kpiTop}>
            <span style={styles.kpiLabel}>
              Total Profit
            </span>

            <span
              style={{
                ...styles.kpiIcon,
                background: "#ecfdf5",
                color: "#16a34a",
              }}
            >
              ↗
            </span>
          </div>

          <div style={styles.kpiValue}>
            {formatCurrency(data.totalProfit)}
          </div>

          <div style={styles.kpiDescription}>
            Overall profit
          </div>
        </div>

        {/* ORDERS */}
        <div style={styles.kpiCard}>
          <div style={styles.kpiTop}>
            <span style={styles.kpiLabel}>
              Total Orders
            </span>

            <span
              style={{
                ...styles.kpiIcon,
                background: "#fff7ed",
                color: "#ea580c",
              }}
            >
              🛒
            </span>
          </div>

          <div style={styles.kpiValue}>
            {data.totalOrders.toLocaleString("en-IN")}
          </div>

          <div style={styles.kpiDescription}>
            Total orders
          </div>
        </div>

        {/* QUANTITY */}
        <div style={styles.kpiCard}>
          <div style={styles.kpiTop}>
            <span style={styles.kpiLabel}>
              Total Quantity
            </span>

            <span
              style={{
                ...styles.kpiIcon,
                background: "#faf5ff",
                color: "#9333ea",
              }}
            >
              📦
            </span>
          </div>

          <div style={styles.kpiValue}>
            {data.totalQuantity.toLocaleString("en-IN")}
          </div>

          <div style={styles.kpiDescription}>
            Items sold
          </div>
        </div>

        {/* PROFIT MARGIN */}
        <div style={styles.kpiCard}>
          <div style={styles.kpiTop}>
            <span style={styles.kpiLabel}>
              Profit Margin
            </span>

            <span
              style={{
                ...styles.kpiIcon,
                background: "#fef2f2",
                color: "#dc2626",
              }}
            >
              %
            </span>
          </div>

          <div style={styles.kpiValue}>
            {data.profitMargin.toFixed(2)}%
          </div>

          <div style={styles.kpiDescription}>
            Profit / Sales
          </div>
        </div>
      </div>

      {/* QUICK ACCESS */}
      <div style={styles.sectionCard}>
        <h2 style={styles.sectionTitle}>
          Quick Access
        </h2>

        <p style={styles.sectionDescription}>
          Explore your business data and analytics.
        </p>

        <div style={styles.quickGrid}>
          {/* CHAT */}
          <button
            type="button"
            onClick={() => router.push("/chat")}
            style={styles.quickCard}
          >
            <span style={styles.quickIcon}>
              💬
            </span>

            <span style={styles.quickContent}>
              <strong style={styles.quickTitle}>
                Ask MetricMind AI
              </strong>

              <span style={styles.quickDescription}>
                Ask questions about your business data.
              </span>
            </span>

            <span style={styles.arrow}>
              →
            </span>
          </button>

          {/* ANALYTICS */}
          <button
            type="button"
            onClick={() => router.push("/analytics")}
            style={styles.quickCard}
          >
            <span style={styles.quickIcon}>
              📈
            </span>

            <span style={styles.quickContent}>
              <strong style={styles.quickTitle}>
                View Analytics
              </strong>

              <span style={styles.quickDescription}>
                View all business charts and trends.
              </span>
            </span>

            <span style={styles.arrow}>
              →
            </span>
          </button>

          {/* REPORTS */}
          <button
            type="button"
            onClick={() => router.push("/reports")}
            style={styles.quickCard}
          >
            <span style={styles.quickIcon}>
              📋
            </span>

            <span style={styles.quickContent}>
              <strong style={styles.quickTitle}>
                View Reports
              </strong>

              <span style={styles.quickDescription}>
                Generate and export business reports.
              </span>
            </span>

            <span style={styles.arrow}>
              →
            </span>
          </button>
        </div>
      </div>

      {/* SYSTEM STATUS */}
      <div style={styles.statusCard}>
        <div style={styles.statusLeft}>
          <span style={styles.statusDot} />

          <div>
            <h3 style={styles.statusTitle}>
              MetricMind AI
            </h3>

            <p style={styles.statusText}>
              Your analytics system is ready.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => router.push("/chat")}
          style={styles.startButton}
        >
          Start a conversation
        </button>
      </div>
    </DashboardLayout>
  );
}

/* =========================
   STYLES
========================= */

const styles: {
  [key: string]: React.CSSProperties;
} = {
  intro: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
    gap: "20px",
  },

  heading: {
    margin: 0,
    fontSize: "34px",
    color: "#172033",
    fontWeight: 700,
  },

  subtitle: {
    margin: "8px 0 0",
    color: "#64748b",
    fontSize: "17px",
  },

  actionButtons: {
    display: "flex",
    gap: "12px",
  },

  refreshButton: {
    padding: "12px 20px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    background: "#ffffff",
    color: "#172033",
    fontWeight: 600,
    cursor: "pointer",
  },

  analyticsButton: {
    padding: "12px 22px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",
  },

  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
    gap: "20px",
    marginBottom: "30px",
  },

  kpiCard: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "24px",
    boxSizing: "border-box",
  },

  kpiTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  kpiLabel: {
    color: "#64748b",
    fontSize: "15px",
    fontWeight: 600,
  },

  kpiIcon: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    fontWeight: 700,
  },

  kpiValue: {
    marginTop: "14px",
    color: "#172033",
    fontSize: "27px",
    fontWeight: 700,
  },

  kpiDescription: {
    marginTop: "14px",
    color: "#94a3b8",
    fontSize: "14px",
  },

  sectionCard: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "28px",
    marginBottom: "25px",
  },

  sectionTitle: {
    margin: 0,
    fontSize: "23px",
    color: "#172033",
  },

  sectionDescription: {
    margin: "6px 0 22px",
    color: "#64748b",
  },

  quickGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "18px",
  },

  quickCard: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    width: "100%",
    padding: "18px",
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    cursor: "pointer",
    textAlign: "left",
  },

  quickIcon: {
    width: "46px",
    height: "46px",
    borderRadius: "10px",
    background: "#eff6ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "22px",
    flexShrink: 0,
  },

  quickContent: {
    flex: 1,
    textAlign: "left",
  },

  quickTitle: {
    display: "block",
    color: "#172033",
    fontSize: "16px",
    marginBottom: "5px",
  },

  quickDescription: {
    display: "block",
    color: "#64748b",
    fontSize: "13px",
  },

  arrow: {
    color: "#2563eb",
    fontSize: "22px",
    fontWeight: 700,
  },

  statusCard: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "20px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  statusLeft: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },

  statusDot: {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: "#22c55e",
    display: "inline-block",
  },

  statusTitle: {
    margin: 0,
    fontSize: "18px",
    color: "#172033",
  },

  statusText: {
    margin: "4px 0 0",
    color: "#64748b",
  },

  startButton: {
    padding: "12px 22px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",
  },
};