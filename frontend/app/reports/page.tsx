"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

interface ReportRow {
  [key: string]: string | number | null;
}

type ReportType =
  | "sales"
  | "profit"
  | "orders"
  | "regions"
  | "categories"
  | "monthly-revenue";

export default function ReportsPage() {
  const [reportType, setReportType] =
    useState<ReportType>("sales");

  const [data, setData] = useState<ReportRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadReport();
  }, [reportType]);

  async function loadReport() {
    setLoading(true);
    setError("");

    try {
      let endpoint = "";

      switch (reportType) {
        case "sales":
          endpoint = "http://localhost:8000/analytics/sales";
          break;

        case "profit":
          endpoint = "http://localhost:8000/analytics/profit";
          break;

        case "orders":
          endpoint = "http://localhost:8000/analytics/orders";
          break;

        case "regions":
          endpoint = "http://localhost:8000/analytics/regions";
          break;

        case "categories":
          endpoint = "http://localhost:8000/analytics/categories";
          break;

        case "monthly-revenue":
          endpoint =
            "http://localhost:8000/analytics/monthly-revenue";
          break;
      }

      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error("Failed to load report data.");
      }

      const result = await response.json();

      let rows: ReportRow[] = [];

      if (Array.isArray(result)) {
        rows = result;
      } else if (Array.isArray(result.data)) {
        rows = result.data;
      } else if (typeof result === "object" && result !== null) {
        rows = [result];
      }

      setData(rows);
    } catch (err) {
      console.error("Report loading error:", err);

      setData([]);

      setError(
        "Unable to load the report. Make sure the FastAPI backend is running."
      );
    } finally {
      setLoading(false);
    }
  }

  function getReportTitle() {
    switch (reportType) {
      case "sales":
        return "Sales Report";

      case "profit":
        return "Profit Report";

      case "orders":
        return "Orders Report";

      case "regions":
        return "Sales by Region";

      case "categories":
        return "Sales by Category";

      case "monthly-revenue":
        return "Monthly Revenue";

      default:
        return "Business Report";
    }
  }

  function formatLabel(value: string) {
    return value
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      );
  }

  function formatValue(
    value: string | number | null
  ) {
    if (value === null || value === undefined) {
      return "-";
    }

    if (typeof value === "number") {
      return value.toLocaleString("en-IN");
    }

    return String(value);
  }

  function exportCSV() {
    if (data.length === 0) {
      alert("There is no report data to export.");
      return;
    }

    const headers = Object.keys(data[0]);

    const rows = data.map((row) =>
      headers
        .map((header) => {
          const value = row[header];

          const text =
            value === null || value === undefined
              ? ""
              : String(value);

          return `"${text.replace(/"/g, '""')}"`;
        })
        .join(",")
    );

    const csv = [
      headers.join(","),
      ...rows,
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `${reportType}-report.csv`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  function exportPDF() {
    if (data.length === 0) {
      alert("There is no report data to export.");
      return;
    }

    window.print();
  }

  const columns =
    data.length > 0
      ? Object.keys(data[0])
      : [];

  return (
    <DashboardLayout title="Reports">
      <div style={styles.page}>
        {/* HEADER */}

        <div style={styles.header}>
          <div>
            <h1 style={styles.headerTitle}>
              Reports
            </h1>

            <p style={styles.headerSubtitle}>
              Generate, view and download business
              reports.
            </p>
          </div>
        </div>

        {/* CONTENT */}

        <div style={styles.content}>
          {/* TITLE */}

          <div style={styles.titleSection}>
            <h2 style={styles.pageTitle}>
              {getReportTitle()}
            </h2>

            <p style={styles.description}>
              Select a report type to view your
              business data.
            </p>
          </div>

          {/* CONTROLS */}

          <div
            className="report-controls"
            style={styles.controlCard}
          >
            <div style={styles.selectGroup}>
              <label style={styles.label}>
                Report Type
              </label>

              <select
                value={reportType}
                onChange={(e) =>
                  setReportType(
                    e.target.value as ReportType
                  )
                }
                style={styles.select}
              >
                <option value="sales">
                  Sales Report
                </option>

                <option value="profit">
                  Profit Report
                </option>

                <option value="orders">
                  Orders Report
                </option>

                <option value="regions">
                  Sales by Region
                </option>

                <option value="categories">
                  Sales by Category
                </option>

                <option value="monthly-revenue">
                  Monthly Revenue
                </option>
              </select>
            </div>

            <div style={styles.actionButtons}>
              <button
                type="button"
                onClick={loadReport}
                style={styles.refreshButton}
              >
                ↻ Refresh
              </button>

              <button
                type="button"
                onClick={exportCSV}
                style={styles.csvButton}
              >
                ↓ Export CSV
              </button>

              <button
                type="button"
                onClick={exportPDF}
                style={styles.pdfButton}
              >
                ↓ Export PDF
              </button>
            </div>
          </div>

          {/* ERROR */}

          {error && (
            <div style={styles.errorBox}>
              {error}
            </div>
          )}

          {/* REPORT CARD */}

          <div
            id="report-content"
            style={styles.reportCard}
          >
            <div style={styles.reportHeader}>
              <div>
                <h3 style={styles.reportTitle}>
                  {getReportTitle()}
                </h3>

                <p style={styles.reportInfo}>
                  {loading
                    ? "Loading report..."
                    : `${data.length} records`}
                </p>
              </div>

              <button
                type="button"
                onClick={loadReport}
                style={styles.viewButton}
              >
                View Report
              </button>
            </div>

            {/* LOADING */}

            {loading ? (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>
                  ⏳
                </div>

                <h3>
                  Loading report data...
                </h3>

                <p>
                  Please wait while the data is
                  being loaded.
                </p>
              </div>
            ) : data.length === 0 ? (
              /* EMPTY */

              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>
                  📊
                </div>

                <h3>
                  No report data available
                </h3>

                <p>
                  Click "View Report" or refresh
                  to load the data.
                </p>
              </div>
            ) : (
              /* TABLE */

              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      {columns.map((column) => (
                        <th
                          key={column}
                          style={styles.th}
                        >
                          {formatLabel(column)}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {data.map(
                      (row, rowIndex) => (
                        <tr key={rowIndex}>
                          {columns.map(
                            (column) => (
                              <td
                                key={column}
                                style={styles.td}
                              >
                                {formatValue(
                                  row[column]
                                )}
                              </td>
                            )
                          )}
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* PRINT / PDF STYLE */}

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }

          aside {
            display: none !important;
          }

          header {
            display: none !important;
          }

          nav {
            display: none !important;
          }

          .report-controls {
            display: none !important;
          }

          #report-content {
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
          }

          #report-content button {
            display: none !important;
          }

          table {
            width: 100% !important;
          }

          th,
          td {
            color: black !important;
          }
        }
      `}</style>
    </DashboardLayout>
  );
}

const styles: {
  [key: string]: React.CSSProperties;
} = {
  page: {
    minHeight: "100vh",
    background: "#ffffff",
    fontFamily:
      "Arial, Helvetica, sans-serif",
  },

  header: {
    background: "#ffffff",
    borderBottom:
      "1px solid #e5e7eb",
    padding: "25px 0",
  },

  headerTitle: {
    margin: 0,
    fontSize: "30px",
    color: "#172033",
    fontWeight: 700,
  },

  headerSubtitle: {
    margin: "6px 0 0",
    color: "#64748b",
    fontSize: "15px",
  },

  content: {
    padding: "30px 0",
  },

  titleSection: {
    marginBottom: "25px",
  },

  pageTitle: {
    margin: 0,
    fontSize: "28px",
    color: "#172033",
    fontWeight: 700,
  },

  description: {
    margin: "7px 0 0",
    color: "#64748b",
    fontSize: "15px",
  },

  controlCard: {
    background: "#ffffff",
    border:
      "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "20px",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: "20px",
    marginBottom: "25px",
  },

  selectGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    width: "300px",
  },

  label: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#172033",
  },

  select: {
    width: "100%",
    padding: "12px",
    border:
      "1px solid #d1d5db",
    borderRadius: "8px",
    background: "#ffffff",
    color: "#172033",
    fontSize: "14px",
    outline: "none",
  },

  actionButtons: {
    display: "flex",
    gap: "10px",
  },

  refreshButton: {
    padding: "11px 16px",
    border:
      "1px solid #d1d5db",
    background: "#ffffff",
    borderRadius: "8px",
    color: "#172033",
    fontWeight: 600,
    cursor: "pointer",
  },

  csvButton: {
    padding: "11px 16px",
    border: "none",
    background: "#16a34a",
    borderRadius: "8px",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",
  },

  pdfButton: {
    padding: "11px 16px",
    border: "none",
    background: "#dc2626",
    borderRadius: "8px",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",
  },

  errorBox: {
    background: "#fef2f2",
    border:
      "1px solid #fecaca",
    color: "#dc2626",
    padding: "14px",
    borderRadius: "8px",
    marginBottom: "20px",
  },

  reportCard: {
    background: "#ffffff",
    border:
      "1px solid #e5e7eb",
    borderRadius: "12px",
    overflow: "hidden",
  },

  reportHeader: {
    padding: "22px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom:
      "1px solid #e5e7eb",
  },

  reportTitle: {
    margin: 0,
    fontSize: "20px",
    color: "#172033",
  },

  reportInfo: {
    margin: "5px 0 0",
    color: "#64748b",
    fontSize: "13px",
  },

  viewButton: {
    padding: "11px 18px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    borderRadius: "8px",
    fontWeight: 600,
    cursor: "pointer",
  },

  tableWrapper: {
    width: "100%",
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse:
      "collapse",
  },

  th: {
    textAlign: "left",
    padding: "14px 18px",
    background: "#f8fafc",
    borderBottom:
      "1px solid #e5e7eb",
    color: "#334155",
    fontSize: "13px",
    fontWeight: 700,
    whiteSpace: "nowrap",
  },

  td: {
    padding: "13px 18px",
    borderBottom:
      "1px solid #f1f5f9",
    color: "#475569",
    fontSize: "13px",
    whiteSpace: "nowrap",
  },

  emptyState: {
    minHeight: "280px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#64748b",
    textAlign: "center",
  },

  emptyIcon: {
    fontSize: "45px",
    marginBottom: "10px",
  },
};