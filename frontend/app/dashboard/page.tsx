"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface DashboardData {
  total_sales: number;
  total_profit: number;
  total_orders: number;
  total_quantity: number;
  margin: number;
}

export default function DashboardPage() {
  const router = useRouter();

  const [data, setData] =
    useState<DashboardData | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  /* =========================================================
     LOAD DASHBOARD DATA
     ========================================================= */

  useEffect(() => {
    loadDashboard();
  }, []);


  async function loadDashboard() {
    try {
      setLoading(true);
      setError("");

      const token =
        localStorage.getItem(
          "access_token"
        );

      const response = await fetch(
        "http://localhost:8000/analytics/summary",
        {
          method: "GET",

          headers: {
            "Content-Type":
              "application/json",

            ...(token
              ? {
                  Authorization:
                    `Bearer ${token}`,
                }
              : {}),
          },
        }
      );

      const result =
        await response.json();

      if (!response.ok) {
        throw new Error(
          result.detail ||
            "Failed to load dashboard data."
        );
      }

      setData(result);

    } catch (err) {
      console.error(
        "Dashboard error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load dashboard."
      );

    } finally {
      setLoading(false);
    }
  }


  /* =========================================================
     LOGOUT
     ========================================================= */

  function handleLogout() {
    localStorage.removeItem(
      "access_token"
    );

    router.push("/login");
  }


  /* =========================================================
     CURRENCY
     ========================================================= */

  function formatCurrency(
    value: number
  ) {
    return new Intl.NumberFormat(
      "en-IN",
      {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }
    ).format(value);
  }


  /* =========================================================
     NUMBER
     ========================================================= */

  function formatNumber(
    value: number
  ) {
    return new Intl.NumberFormat(
      "en-IN"
    ).format(value);
  }


  /* =========================================================
     PAGE
     ========================================================= */

  return (
    <main style={styles.page}>

      {/* =====================================================
          SIDEBAR
          ===================================================== */}

      <aside style={styles.sidebar}>

        {/* LOGO */}

        <div style={styles.logo}>
          MetricMind
        </div>


        {/* NAVIGATION */}

        <nav style={styles.navigation}>

          <button
            style={styles.navItem}
            onClick={() =>
              router.push("/")
            }
          >
            <span style={styles.navIcon}>
              🏠
            </span>

            Home
          </button>


          <button
            style={styles.navItem}
            onClick={() =>
              router.push("/chat")
            }
          >
            <span style={styles.navIcon}>
              💬
            </span>

            Chat
          </button>


          <button
            style={{
              ...styles.navItem,
              ...styles.activeNavItem,
            }}
          >
            <span style={styles.navIcon}>
              📊
            </span>

            Dashboard
          </button>


          <button
            style={styles.navItem}
            onClick={() =>
              router.push("/analytics")
            }
          >
            <span style={styles.navIcon}>
              📈
            </span>

            Analytics
          </button>


          <button
            style={styles.navItem}
            onClick={() =>
              router.push("/records")
            }
          >
            <span style={styles.navIcon}>
              📁
            </span>

            Records
          </button>


          <button
            style={styles.navItem}
            onClick={() =>
              router.push("/settings")
            }
          >
            <span style={styles.navIcon}>
              ⚙️
            </span>

            Settings
          </button>

        </nav>


        {/* SIDEBAR BOTTOM */}

        <div style={styles.sidebarBottom}>

          <button
            style={styles.logoutSidebar}
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>

      </aside>


      {/* =====================================================
          MAIN CONTENT
          ===================================================== */}

      <section style={styles.main}>

        {/* ===================================================
            TOP BAR
            =================================================== */}

        <header style={styles.topbar}>

          <div>
            <h1 style={styles.topTitle}>
              MetricMind Dashboard
            </h1>
          </div>


          <div style={styles.topRight}>

            {/* NOTIFICATION */}

            <button
              style={styles.notificationButton}
              onClick={() =>
                alert(
                  "No new notifications."
                )
              }
            >
              <span style={styles.bell}>
                🔔
              </span>

              <span>
                Notifications
              </span>
            </button>


            {/* PROFILE */}

            <button
              style={styles.profileButton}
              onClick={() =>
                router.push(
                  "/settings"
                )
              }
            >
              <span style={styles.profileIcon}>
                👤
              </span>

              <span>
                Admin
              </span>
            </button>

          </div>

        </header>


        {/* ===================================================
            DASHBOARD CONTENT
            =================================================== */}

        <div style={styles.content}>

          {/* PAGE HEADER */}

          <div style={styles.pageHeader}>

            <div>

              <h2 style={styles.heading}>
                Business Dashboard
              </h2>

              <p style={styles.subtitle}>
                Welcome back! Here's your
                business overview.
              </p>

            </div>


            <div
              style={styles.headerActions}
            >

              <button
                style={styles.refreshButton}
                onClick={
                  loadDashboard
                }
              >
                ↻ Refresh
              </button>

              <button
                style={
                  styles.analyticsButton
                }
                onClick={() =>
                  router.push(
                    "/analytics"
                  )
                }
              >
                View Analytics →
              </button>

            </div>

          </div>


          {/* =================================================
              ERROR
              ================================================= */}

          {error && (
            <div style={styles.errorBox}>
              <strong>
                Unable to load dashboard
              </strong>

              <div>
                {error}
              </div>
            </div>
          )}


          {/* =================================================
              LOADING
              ================================================= */}

          {loading ? (

            <div style={styles.loadingCard}>

              <div
                style={styles.loadingIcon}
              >
                ⟳
              </div>

              <p>
                Loading business
                overview...
              </p>

            </div>

          ) : (

            <>
              {/* =============================================
                  KPI CARDS
                  ============================================= */}

              <div style={styles.cardGrid}>

                {/* SALES */}

                <MetricCard
                  title="Total Sales"
                  value={
                    data
                      ? formatCurrency(
                          data.total_sales
                        )
                      : "₹0"
                  }
                  icon="₹"
                  description="Overall sales"
                  iconBackground="#eff6ff"
                  iconColor="#2563eb"
                />


                {/* PROFIT */}

                <MetricCard
                  title="Total Profit"
                  value={
                    data
                      ? formatCurrency(
                          data.total_profit
                        )
                      : "₹0"
                  }
                  icon="↗"
                  description="Overall profit"
                  iconBackground="#f0fdf4"
                  iconColor="#16a34a"
                />


                {/* ORDERS */}

                <MetricCard
                  title="Total Orders"
                  value={
                    data
                      ? formatNumber(
                          data.total_orders
                        )
                      : "0"
                  }
                  icon="🛒"
                  description="Total orders"
                  iconBackground="#fff7ed"
                  iconColor="#ea580c"
                />


                {/* QUANTITY */}

                <MetricCard
                  title="Total Quantity"
                  value={
                    data
                      ? formatNumber(
                          data.total_quantity
                        )
                      : "0"
                  }
                  icon="📦"
                  description="Items sold"
                  iconBackground="#faf5ff"
                  iconColor="#9333ea"
                />


                {/* MARGIN */}

                <MetricCard
                  title="Profit Margin"
                  value={
                    data
                      ? `${data.margin.toFixed(
                          2
                        )}%`
                      : "0%"
                  }
                  icon="%"
                  description="Profit / Sales"
                  iconBackground="#fef2f2"
                  iconColor="#dc2626"
                />

              </div>


              {/* =============================================
                  QUICK ACTIONS
                  ============================================= */}

              <section
                style={
                  styles.quickSection
                }
              >

                <h3
                  style={
                    styles.sectionTitle
                  }
                >
                  Quick Access
                </h3>

                <p
                  style={
                    styles.sectionSubtitle
                  }
                >
                  Explore your business
                  data and analytics.
                </p>


                <div
                  style={
                    styles.quickGrid
                  }
                >

                  {/* CHAT */}

                  <button
                    style={
                      styles.quickCard
                    }
                    onClick={() =>
                      router.push(
                        "/chat"
                      )
                    }
                  >

                    <div
                      style={
                        styles.quickIcon
                      }
                    >
                      💬
                    </div>

                    <div>

                      <h4
                        style={
                          styles.quickTitle
                        }
                      >
                        Ask MetricMind AI
                      </h4>

                      <p
                        style={
                          styles.quickText
                        }
                      >
                        Ask questions about
                        your business data.
                      </p>

                    </div>

                    <span
                      style={
                        styles.arrow
                      }
                    >
                      →
                    </span>

                  </button>


                  {/* ANALYTICS */}

                  <button
                    style={
                      styles.quickCard
                    }
                    onClick={() =>
                      router.push(
                        "/analytics"
                      )
                    }
                  >

                    <div
                      style={
                        styles.quickIcon
                      }
                    >
                      📈
                    </div>

                    <div>

                      <h4
                        style={
                          styles.quickTitle
                        }
                      >
                        View Analytics
                      </h4>

                      <p
                        style={
                          styles.quickText
                        }
                      >
                        View all business
                        charts and trends.
                      </p>

                    </div>

                    <span
                      style={
                        styles.arrow
                      }
                    >
                      →
                    </span>

                  </button>


                  {/* RECORDS */}

                  <button
                    style={
                      styles.quickCard
                    }
                    onClick={() =>
                      router.push(
                        "/records"
                      )
                    }
                  >

                    <div
                      style={
                        styles.quickIcon
                      }
                    >
                      📁
                    </div>

                    <div>

                      <h4
                        style={
                          styles.quickTitle
                        }
                      >
                        Records
                      </h4>

                      <p
                        style={
                          styles.quickText
                        }
                      >
                        Browse your business
                        records.
                      </p>

                    </div>

                    <span
                      style={
                        styles.arrow
                      }
                    >
                      →
                    </span>

                  </button>

                </div>

              </section>


              {/* =============================================
                  STATUS
                  ============================================= */}

              <section
                style={
                  styles.statusCard
                }
              >

                <div
                  style={
                    styles.statusLeft
                  }
                >

                  <div
                    style={
                      styles.statusDot
                    }
                  />

                  <div>

                    <strong>
                      MetricMind AI
                    </strong>

                    <p
                      style={
                        styles.statusText
                      }
                    >
                      Your analytics system
                      is ready.
                    </p>

                  </div>

                </div>


                <button
                  style={
                    styles.chatButton
                  }
                  onClick={() =>
                    router.push(
                      "/chat"
                    )
                  }
                >
                  Start a conversation
                </button>

              </section>

            </>

          )}

        </div>

      </section>

    </main>
  );
}


/* ============================================================
   METRIC CARD COMPONENT
   ============================================================ */

function MetricCard({
  title,
  value,
  icon,
  description,
  iconBackground,
  iconColor,
}: {
  title: string;
  value: string;
  icon: string;
  description: string;
  iconBackground: string;
  iconColor: string;
}) {
  return (
    <div style={styles.metricCard}>

      <div style={styles.metricTop}>

        <div>

          <p
            style={
              styles.metricTitle
            }
          >
            {title}
          </p>

          <h3
            style={
              styles.metricValue
            }
          >
            {value}
          </h3>

        </div>


        <div
          style={{
            ...styles.metricIcon,
            background:
              iconBackground,
            color: iconColor,
          }}
        >
          {icon}
        </div>

      </div>


      <p
        style={
          styles.metricDescription
        }
      >
        {description}
      </p>

    </div>
  );
}


/* ============================================================
   STYLES
   ============================================================ */

const styles: {
  [key: string]: React.CSSProperties;
} = {

  /* PAGE */

  page: {
    minHeight: "100vh",
    background: "#f4f6f9",
    fontFamily:
      "Arial, Helvetica, sans-serif",
    display: "flex",
  },


  /* ==========================================================
     SIDEBAR
     ========================================================== */

  sidebar: {
    width: "250px",
    minHeight: "100vh",
    background: "#1e293b",
    color: "#ffffff",
    position: "fixed",
    left: 0,
    top: 0,
    bottom: 0,
    padding: "25px 15px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
  },


  logo: {
    fontSize: "30px",
    fontWeight: "700",
    padding:
      "0 10px 30px 10px",
  },


  navigation: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },


  navItem: {
    width: "100%",
    border: "none",
    background: "transparent",
    color: "#ffffff",
    textAlign: "left",
    padding: "13px 10px",
    fontSize: "16px",
    borderRadius: "7px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },


  activeNavItem: {
    background: "#2563eb",
  },


  navIcon: {
    width: "23px",
    textAlign: "center",
  },


  sidebarBottom: {
    marginTop: "auto",
    paddingTop: "20px",
    borderTop:
      "1px solid rgba(255,255,255,0.12)",
  },


  logoutSidebar: {
    width: "100%",
    border: "none",
    background: "transparent",
    color: "#cbd5e1",
    padding: "12px 10px",
    textAlign: "left",
    fontSize: "15px",
    cursor: "pointer",
    borderRadius: "7px",
  },


  /* ==========================================================
     MAIN
     ========================================================== */

  main: {
    marginLeft: "250px",
    width: "calc(100% - 250px)",
    minHeight: "100vh",
  },


  /* ==========================================================
     TOP BAR
     ========================================================== */

  topbar: {
    height: "88px",
    background: "#ffffff",
    borderBottom:
      "1px solid #e5e7eb",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    padding: "0 35px",
    boxSizing: "border-box",
  },


  topTitle: {
    margin: 0,
    fontSize: "28px",
    fontWeight: "700",
    color: "#172033",
  },


  topRight: {
    display: "flex",
    alignItems: "center",
    gap: "25px",
  },


  notificationButton: {
    border: "none",
    background: "transparent",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "15px",
    color: "#172033",
    cursor: "pointer",
  },


  bell: {
    fontSize: "18px",
  },


  profileButton: {
    border: "none",
    background: "transparent",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "15px",
    color: "#172033",
    cursor: "pointer",
  },


  profileIcon: {
    fontSize: "18px",
  },


  /* ==========================================================
     CONTENT
     ========================================================== */

  content: {
    padding: "35px",
    boxSizing: "border-box",
  },


  pageHeader: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },


  heading: {
    margin: 0,
    fontSize: "32px",
    fontWeight: "700",
    color: "#172033",
  },


  subtitle: {
    margin: "7px 0 0",
    fontSize: "16px",
    color: "#718096",
  },


  headerActions: {
    display: "flex",
    gap: "10px",
  },


  refreshButton: {
    border:
      "1px solid #d1d5db",
    background: "#ffffff",
    color: "#172033",
    padding: "11px 17px",
    borderRadius: "7px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },


  analyticsButton: {
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    padding: "11px 17px",
    borderRadius: "7px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },


  /* ==========================================================
     KPI CARDS
     ========================================================== */

  cardGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(5, minmax(0, 1fr))",
    gap: "18px",
    marginBottom: "30px",
  },


  metricCard: {
    background: "#ffffff",
    border:
      "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "22px",
    boxSizing: "border-box",
    boxShadow:
      "0 4px 12px rgba(0,0,0,0.04)",
  },


  metricTop: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "flex-start",
    gap: "10px",
  },


  metricTitle: {
    margin: 0,
    color: "#64748b",
    fontSize: "14px",
    fontWeight: "600",
  },


  metricValue: {
    margin:
      "10px 0 0",
    color: "#172033",
    fontSize: "25px",
    fontWeight: "700",
  },


  metricIcon: {
    width: "42px",
    height: "42px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
    fontSize: "18px",
    flexShrink: 0,
  },


  metricDescription: {
    margin:
      "17px 0 0",
    color: "#94a3b8",
    fontSize: "12px",
  },


  /* ==========================================================
     QUICK ACCESS
     ========================================================== */

  quickSection: {
    background: "#ffffff",
    border:
      "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "25px",
    marginBottom: "22px",
  },


  sectionTitle: {
    margin: 0,
    fontSize: "20px",
    color: "#172033",
  },


  sectionSubtitle: {
    margin:
      "5px 0 20px",
    color: "#718096",
    fontSize: "14px",
  },


  quickGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(3, 1fr)",
    gap: "15px",
  },


  quickCard: {
    border:
      "1px solid #e5e7eb",
    background: "#ffffff",
    borderRadius: "10px",
    padding: "18px",
    display: "flex",
    alignItems: "center",
    gap: "14px",
    textAlign: "left",
    cursor: "pointer",
  },


  quickIcon: {
    width: "42px",
    height: "42px",
    background: "#eff6ff",
    borderRadius: "9px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "19px",
    flexShrink: 0,
  },


  quickTitle: {
    margin: 0,
    fontSize: "15px",
    color: "#172033",
  },


  quickText: {
    margin:
      "5px 0 0",
    color: "#718096",
    fontSize: "12px",
    lineHeight: "1.4",
  },


  arrow: {
    marginLeft: "auto",
    fontSize: "20px",
    color: "#2563eb",
  },


  /* ==========================================================
     STATUS
     ========================================================== */

  statusCard: {
    background: "#ffffff",
    border:
      "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "18px 22px",
    display: "flex",
    alignItems: "center",
    justifyContent:
      "space-between",
  },


  statusLeft: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },


  statusDot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    background: "#22c55e",
  },


  statusText: {
    margin:
      "4px 0 0",
    color: "#718096",
    fontSize: "13px",
  },


  chatButton: {
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    padding: "10px 15px",
    borderRadius: "7px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
  },


  /* ==========================================================
     LOADING
     ========================================================== */

  loadingCard: {
    minHeight: "400px",
    background: "#ffffff",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#718096",
  },


  loadingIcon: {
    fontSize: "35px",
    marginBottom: "10px",
  },


  /* ==========================================================
     ERROR
     ========================================================== */

  errorBox: {
    background: "#fef2f2",
    border:
      "1px solid #fecaca",
    color: "#b91c1c",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px",
    lineHeight: "1.6",
    fontSize: "14px",
  },
};