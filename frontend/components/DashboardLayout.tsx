"use client";

import { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
}

export default function DashboardLayout({
  children,
  title = "MetricMind",
}: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  const menuItems = [
    { label: "Home", icon: "🏠", path: "/" },
    { label: "Chat", icon: "💬", path: "/chat" },
    { label: "Dashboard", icon: "📊", path: "/dashboard" },
    { label: "Analytics", icon: "📈", path: "/analytics" },
    { label: "Reports", icon: "📋", path: "/reports" },
    { label: "Chat History", icon: "🕘", path: "/chat-history" },
    { label: "Profile", icon: "👤", path: "/profile" },
    { label: "Settings", icon: "⚙️", path: "/settings" },
  ];

  function isActive(path: string) {
    if (path === "/") {
      return pathname === "/";
    }

    return pathname === path || pathname.startsWith(path + "/");
  }

  return (
    <div style={styles.page}>
      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <div style={styles.logoSection}>
          <div style={styles.logo}>M</div>

          <div>
            <div style={styles.logoText}>MetricMind</div>
            <div style={styles.logoSubText}>
              Agentic Semantic BI
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav style={styles.navigation}>
          {menuItems.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => router.push(item.path)}
              style={{
                ...styles.navItem,
                ...(isActive(item.path)
                  ? styles.navItemActive
                  : {}),
              }}
            >
              <span style={styles.navIcon}>
                {item.icon}
              </span>

              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* LOGOUT */}
        <div style={styles.bottomSection}>
          <button
            type="button"
            onClick={() => {
              localStorage.removeItem("access_token");
              localStorage.removeItem("metricmind_profile");
              router.push("/login");
            }}
            style={styles.logoutButton}
          >
            <span style={styles.navIcon}>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div style={styles.mainArea}>
        {/* TOP BAR */}
        <header style={styles.topBar}>
          <h1 style={styles.pageTitle}>{title}</h1>

          <div style={styles.topRight}>
            <span style={styles.notification}>🔔</span>

            <button
              type="button"
              style={styles.profileButton}
              onClick={() => router.push("/profile")}
            >
              👤 Profile
            </button>
          </div>
        </header>

        {/* CONTENT */}
        <main style={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}

const styles: {
  [key: string]: React.CSSProperties;
} = {
  /* FULL PAGE */
  page: {
    minHeight: "100vh",
    display: "flex",
    background: "#ffffff",
    color: "#172033",
    fontFamily: "Arial, Helvetica, sans-serif",
  },

  /* SIDEBAR */
  sidebar: {
    width: "250px",
    minHeight: "100vh",
    background: "#ffffff",
    borderRight: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    position: "fixed",
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 10,
  },

  logoSection: {
    height: "85px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "0 20px",
    borderBottom: "1px solid #e5e7eb",
    boxSizing: "border-box",
  },

  logo: {
    width: "42px",
    height: "42px",
    borderRadius: "10px",
    background: "#2563eb",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "22px",
    fontWeight: 700,
  },

  logoText: {
    fontSize: "20px",
    fontWeight: 700,
    color: "#172033",
  },

  logoSubText: {
    marginTop: "3px",
    fontSize: "10px",
    color: "#64748b",
  },

  navigation: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    padding: "20px 14px",
    flex: 1,
  },

  navItem: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "12px 14px",
    border: "none",
    borderRadius: "9px",
    background: "transparent",
    color: "#64748b",
    fontSize: "15px",
    cursor: "pointer",
    textAlign: "left",
  },

  navItemActive: {
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: 600,
  },

  navIcon: {
    width: "25px",
    textAlign: "center",
    fontSize: "18px",
  },

  bottomSection: {
    padding: "15px 14px",
    borderTop: "1px solid #e5e7eb",
  },

  logoutButton: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "12px 14px",
    border: "none",
    borderRadius: "9px",
    background: "#ffffff",
    color: "#dc2626",
    fontSize: "15px",
    cursor: "pointer",
    textAlign: "left",
  },

  /* MAIN */
  mainArea: {
    marginLeft: "250px",
    width: "calc(100% - 250px)",
    minHeight: "100vh",
    background: "#ffffff",
  },

  /* TOP BAR */
  topBar: {
    height: "85px",
    background: "#ffffff",
    borderBottom: "1px solid #e5e7eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 30px",
    boxSizing: "border-box",
  },

  pageTitle: {
    margin: 0,
    fontSize: "24px",
    fontWeight: 700,
    color: "#172033",
  },

  topRight: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  notification: {
    fontSize: "20px",
    cursor: "pointer",
  },

  profileButton: {
    border: "none",
    background: "transparent",
    color: "#172033",
    fontSize: "14px",
    cursor: "pointer",
  },

  /* PAGE CONTENT */
  content: {
    minHeight: "calc(100vh - 85px)",
    padding: "30px",
    boxSizing: "border-box",
    background: "#ffffff",
  },
};