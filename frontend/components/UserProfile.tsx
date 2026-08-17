"use client";

import { useEffect, useState } from "react";

interface ProfileData {
  username: string;
  name: string;
  email: string;
  phone: string;
}

export default function UserProfile() {
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    // Get the email used during login
    const loginEmail =
      localStorage.getItem("metricmind_login_email") || "";

    // Email should always come from login
    setEmail(loginEmail);

    // Load saved profile
    const savedProfile =
      localStorage.getItem("metricmind_profile");

    if (savedProfile) {
      try {
        const profile: ProfileData =
          JSON.parse(savedProfile);

        /*
         * Important:
         * If the old username is the same as the login email,
         * don't use it as the profile username.
         */
        if (
          profile.username &&
          profile.username !== loginEmail
        ) {
          setUsername(profile.username);
        } else {
          setUsername("");
        }

        setName(profile.name || "");
        setPhone(profile.phone || "");
      } catch (error) {
        console.error(
          "Failed to load profile:",
          error
        );
      }
    }
  }, []);

  function handleSave(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!username.trim()) {
      setError("Please enter a username.");
      return;
    }

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Login email was not found.");
      return;
    }

    if (
      newPassword &&
      newPassword !== confirmPassword
    ) {
      setError("Passwords do not match.");
      return;
    }

    if (
      newPassword &&
      newPassword.length < 6
    ) {
      setError(
        "Password must contain at least 6 characters."
      );
      return;
    }

    const profile: ProfileData = {
      username: username.trim(),
      name: name.trim(),
      email: email,
      phone: phone.trim(),
    };

    localStorage.setItem(
      "metricmind_profile",
      JSON.stringify(profile)
    );

    /*
     * Do not store the actual password in localStorage.
     * Password changes should be handled by the backend.
     */

    setNewPassword("");
    setConfirmPassword("");

    setMessage(
      "Profile saved successfully."
    );

    setTimeout(() => {
      setMessage("");
    }, 3000);
  }

  return (
    <div style={styles.container}>

      {/* PROFILE CARD */}

      <div style={styles.card}>

        {/* HEADER */}

        <div style={styles.header}>

          <div style={styles.avatar}>
            {username
              ? username
                  .charAt(0)
                  .toUpperCase()
              : "U"}
          </div>

          <div>
            <h2 style={styles.title}>
              User Profile
            </h2>

            <p style={styles.subtitle}>
              Manage your personal information
            </p>
          </div>

        </div>

        <form onSubmit={handleSave}>

          {/* USERNAME */}

          <div style={styles.formGroup}>

            <label style={styles.label}>
              Username
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              placeholder="Enter your username"
              style={styles.input}
              required
            />

            <p style={styles.helpText}>
              This is your profile username,
              not your login email.
            </p>

          </div>

          {/* FULL NAME */}

          <div style={styles.formGroup}>

            <label style={styles.label}>
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="Enter your full name"
              style={styles.input}
              required
            />

          </div>

          {/* EMAIL */}

          <div style={styles.formGroup}>

            <label style={styles.label}>
              Login Email
            </label>

            <input
              type="email"
              value={email}
              readOnly
              style={{
                ...styles.input,
                ...styles.readOnlyInput,
              }}
            />

            <p style={styles.helpText}>
              This email comes from your login
              account and cannot be changed here.
            </p>

          </div>

          {/* PHONE */}

          <div style={styles.formGroup}>

            <label style={styles.label}>
              Phone Number
            </label>

            <input
              type="tel"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              placeholder="Enter your phone number"
              style={styles.input}
            />

          </div>

          {/* PASSWORD */}

          <div style={styles.passwordSection}>

            <h3 style={styles.sectionTitle}>
              Change Password
            </h3>

            <p style={styles.sectionDescription}>
              Enter a new password only if you
              want to change your current password.
            </p>

            {/* NEW PASSWORD */}

            <div style={styles.formGroup}>

              <label style={styles.label}>
                New Password
              </label>

              <input
                type="password"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
                placeholder="Enter new password"
                style={styles.input}
                autoComplete="new-password"
              />

            </div>

            {/* CONFIRM PASSWORD */}

            <div style={styles.formGroup}>

              <label style={styles.label}>
                Confirm New Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }
                placeholder="Confirm new password"
                style={styles.input}
                autoComplete="new-password"
              />

            </div>

            <p style={styles.securityText}>
              Your current password is not
              displayed for security reasons.
            </p>

          </div>

          {/* ERROR */}

          {error && (
            <div style={styles.errorMessage}>
              ✕ {error}
            </div>
          )}

          {/* SUCCESS */}

          {message && (
            <div style={styles.successMessage}>
              ✓ {message}
            </div>
          )}

          {/* SAVE */}

          <button
            type="submit"
            style={styles.saveButton}
          >
            Save Profile
          </button>

        </form>

      </div>

      {/* ACCOUNT SUMMARY */}

      <div style={styles.summaryCard}>

        <h3 style={styles.summaryTitle}>
          Account Information
        </h3>

        <div style={styles.summaryRow}>
          <span style={styles.summaryLabel}>
            Username
          </span>

          <span style={styles.summaryValue}>
            {username || "Not provided"}
          </span>
        </div>

        <div style={styles.summaryRow}>
          <span style={styles.summaryLabel}>
            Full Name
          </span>

          <span style={styles.summaryValue}>
            {name || "Not provided"}
          </span>
        </div>

        <div style={styles.summaryRow}>
          <span style={styles.summaryLabel}>
            Login Email
          </span>

          <span style={styles.summaryValue}>
            {email || "Not provided"}
          </span>
        </div>

        <div style={styles.summaryRow}>
          <span style={styles.summaryLabel}>
            Phone
          </span>

          <span style={styles.summaryValue}>
            {phone || "Not provided"}
          </span>
        </div>

        <div
          style={{
            ...styles.summaryRow,
            borderBottom: "none",
          }}
        >
          <span style={styles.summaryLabel}>
            Password
          </span>

          <span style={styles.summaryValue}>
            ••••••••
          </span>
        </div>

      </div>

    </div>
  );
}

const styles: {
  [key: string]: React.CSSProperties;
} = {
  container: {
    maxWidth: "850px",
    margin: "0 auto",
  },

  card: {
    background: "#ffffff",
    borderRadius: "14px",
    padding: "30px",
    border: "1px solid #e5e7eb",
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
    marginBottom: "30px",
  },

  avatar: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    background: "#2563eb",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "26px",
    fontWeight: 700,
  },

  title: {
    margin: 0,
    color: "#172033",
    fontSize: "27px",
  },

  subtitle: {
    margin: "6px 0 0",
    color: "#64748b",
    fontSize: "15px",
  },

  formGroup: {
    marginBottom: "20px",
  },

  label: {
    display: "block",
    marginBottom: "8px",
    color: "#172033",
    fontSize: "15px",
    fontWeight: 600,
  },

  input: {
    width: "100%",
    padding: "13px 14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "15px",
    color: "#172033",
    background: "#ffffff",
    boxSizing: "border-box",
    outline: "none",
  },

  readOnlyInput: {
    background: "#eaf1ff",
    cursor: "not-allowed",
  },

  helpText: {
    margin: "7px 0 0",
    color: "#64748b",
    fontSize: "13px",
  },

  passwordSection: {
    marginTop: "30px",
    paddingTop: "25px",
    borderTop: "1px solid #e5e7eb",
  },

  sectionTitle: {
    margin: 0,
    color: "#172033",
    fontSize: "20px",
  },

  sectionDescription: {
    margin: "7px 0 20px",
    color: "#64748b",
    fontSize: "14px",
  },

  securityText: {
    marginTop: "-5px",
    color: "#64748b",
    fontSize: "13px",
  },

  errorMessage: {
    marginBottom: "15px",
    padding: "12px",
    borderRadius: "8px",
    background: "#fef2f2",
    color: "#dc2626",
    fontWeight: 600,
  },

  successMessage: {
    marginBottom: "15px",
    padding: "12px",
    borderRadius: "8px",
    background: "#ecfdf5",
    color: "#16a34a",
    fontWeight: 600,
  },

  saveButton: {
    marginTop: "10px",
    padding: "13px 26px",
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
  },

  summaryCard: {
    marginTop: "20px",
    background: "#ffffff",
    borderRadius: "14px",
    padding: "25px 30px",
    border: "1px solid #e5e7eb",
  },

  summaryTitle: {
    margin: 0,
    color: "#172033",
    fontSize: "20px",
  },

  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 0",
    borderBottom: "1px solid #f1f5f9",
  },

  summaryLabel: {
    color: "#64748b",
    fontSize: "14px",
  },

  summaryValue: {
    color: "#172033",
    fontSize: "15px",
    fontWeight: 600,
  },
};
