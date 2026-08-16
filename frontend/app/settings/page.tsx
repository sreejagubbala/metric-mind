"use client";

import { useRouter } from "next/navigation";
import DashboardLayout from "../../components/DashboardLayout";
import ThemeSettings from "../../components/ThemeSettings";
import NotificationSettings from "../../components/NotificationSettings";

export default function SettingsPage() {
  const router = useRouter();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("access_token");

    router.push("/login");
  }

  return (
    <DashboardLayout title="Settings">
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {/* PAGE HEADER */}
        <div style={{ marginBottom: "25px" }}>
          <h2
            style={{
              margin: 0,
              fontSize: "32px",
              color: "#ffffff",
            }}
          >
            Settings
          </h2>

          <p
            style={{
              marginTop: "8px",
              color: "#cbd5e1",
              fontSize: "16px",
            }}
          >
            Manage your MetricMind preferences and account.
          </p>
        </div>

        {/* ACCOUNT */}
        <div style={styles.card}>
          <h3 style={styles.title}>👤 Account</h3>

          <p style={styles.description}>
            Manage your profile information.
          </p>

          <button
            type="button"
            onClick={() => router.push("/profile")}
            style={styles.profileButton}
          >
            Edit Profile
          </button>
        </div>

        {/* THEME SETTINGS */}
        <div style={styles.card}>
          <ThemeSettings />
        </div>

        {/* NOTIFICATION SETTINGS */}
        <div style={styles.card}>
          <NotificationSettings />
        </div>

        {/* LOGOUT */}
        <div style={styles.logoutCard}>
          <h3 style={styles.logoutTitle}>
            🚪 Logout
          </h3>

          <p style={styles.description}>
            Sign out of your MetricMind account.
          </p>

          <button
            type="button"
            onClick={handleLogout}
            style={styles.logoutButton}
          >
            Logout
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

const styles: {
  [key: string]: React.CSSProperties;
} = {
  card: {
    background: "#ffffff",
    borderRadius: "14px",
    padding: "25px",
    border: "1px solid #e5e7eb",
    marginBottom: "20px",
  },

  title: {
    margin: 0,
    color: "#172033",
    fontSize: "20px",
  },

  description: {
    margin: "8px 0 20px",
    color: "#64748b",
    fontSize: "15px",
  },

  profileButton: {
    padding: "11px 20px",
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
  },

  logoutCard: {
    background: "#ffffff",
    borderRadius: "14px",
    padding: "25px",
    border: "1px solid #fecaca",
    marginBottom: "20px",
  },

  logoutTitle: {
    margin: 0,
    color: "#991b1b",
    fontSize: "20px",
  },

  logoutButton: {
    padding: "12px 25px",
    background: "#dc2626",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
  },
};