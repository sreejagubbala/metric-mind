"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  // ==========================================================
  // FORM STATE
  // ==========================================================

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);


  // ==========================================================
  // REGISTER
  // ==========================================================

  const handleRegister = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");


    // --------------------------------------------------------
    // VALIDATION
    // --------------------------------------------------------

    const username = fullName.trim();
    const userEmail = email.trim();

    if (!username) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (!userEmail) {
      setErrorMessage("Please enter your email address.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage(
        "Password must be at least 6 characters."
      );
      return;
    }

    // bcrypt has a 72-byte password limit
    if (new TextEncoder().encode(password).length > 72) {
      setErrorMessage(
        "Password cannot be longer than 72 bytes."
      );
      return;
    }


    // --------------------------------------------------------
    // SEND REQUEST
    // --------------------------------------------------------

    try {
      setIsLoading(true);

      const response = await fetch(
        "http://localhost:8000/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },

          body: JSON.stringify({
            username: username,
            email: userEmail,
            password: password,
            role: "user",
          }),
        }
      );


      // ------------------------------------------------------
      // READ RESPONSE
      // ------------------------------------------------------

      let data: any = {};

      try {
        data = await response.json();
      } catch {
        data = {};
      }


      // ------------------------------------------------------
      // BACKEND ERROR
      // ------------------------------------------------------

      if (!response.ok) {
        let message = "Registration failed.";

        if (typeof data.detail === "string") {
          message = data.detail;
        } else if (Array.isArray(data.detail)) {
          message = data.detail
            .map((item: any) => {
              if (typeof item === "string") {
                return item;
              }

              return item?.msg || "Invalid input.";
            })
            .join(", ");
        }

        setErrorMessage(message);
        return;
      }


      // ------------------------------------------------------
      // SUCCESS
      // ------------------------------------------------------

      setSuccessMessage(
        "Account created successfully! Redirecting to login..."
      );

      // Clear form
      setFullName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");


      // Redirect after short delay
      setTimeout(() => {
        router.push("/login");
      }, 1200);

    } catch (error) {

      console.error(
        "Registration error:",
        error
      );

      setErrorMessage(
        "Unable to connect to the backend. Make sure FastAPI is running on port 8000."
      );

    } finally {
      setIsLoading(false);
    }
  };


  // ==========================================================
  // UI
  // ==========================================================

  return (
    <main style={styles.page}>

      <div style={styles.card}>

        {/* ==================================================
            LOGO
        ================================================== */}

        <div style={styles.logoContainer}>

          <div style={styles.logo}>
            M
          </div>

          <h1 style={styles.title}>
            MetricMind
          </h1>

          <p style={styles.subtitle}>
            Agentic Semantic BI Engine
          </p>

        </div>


        {/* ==================================================
            HEADING
        ================================================== */}

        <h2 style={styles.heading}>
          Create Account
        </h2>

        <p style={styles.description}>
          Create your MetricMind account to access
          your analytics dashboard.
        </p>


        {/* ==================================================
            ERROR
        ================================================== */}

        {errorMessage && (
          <div style={styles.errorBox}>
            {errorMessage}
          </div>
        )}


        {/* ==================================================
            SUCCESS
        ================================================== */}

        {successMessage && (
          <div style={styles.successBox}>
            {successMessage}
          </div>
        )}


        {/* ==================================================
            FORM
        ================================================== */}

        <form
          onSubmit={handleRegister}
          style={styles.form}
        >

          {/* Full Name */}

          <div style={styles.inputGroup}>

            <label
              htmlFor="fullName"
              style={styles.label}
            >
              Full Name
            </label>

            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(event) =>
                setFullName(event.target.value)
              }
              required
              disabled={isLoading}
              autoComplete="name"
              style={styles.input}
            />

          </div>


          {/* Email */}

          <div style={styles.inputGroup}>

            <label
              htmlFor="email"
              style={styles.label}
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              required
              disabled={isLoading}
              autoComplete="email"
              style={styles.input}
            />

          </div>


          {/* Password */}

          <div style={styles.inputGroup}>

            <label
              htmlFor="password"
              style={styles.label}
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
              disabled={isLoading}
              autoComplete="new-password"
              style={styles.input}
            />

          </div>


          {/* Confirm Password */}

          <div style={styles.inputGroup}>

            <label
              htmlFor="confirmPassword"
              style={styles.label}
            >
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(
                  event.target.value
                )
              }
              required
              disabled={isLoading}
              autoComplete="new-password"
              style={styles.input}
            />

          </div>


          {/* Password hint */}

          <p style={styles.passwordHint}>
            Password must be at least 6 characters.
          </p>


          {/* Submit */}

          <button
            type="submit"
            disabled={isLoading}
            style={{
              ...styles.registerButton,
              ...(isLoading
                ? styles.registerButtonDisabled
                : {}),
            }}
          >
            {isLoading
              ? "Creating Account..."
              : "Create Account"}
          </button>

        </form>


        {/* ==================================================
            LOGIN LINK
        ================================================== */}

        <div style={styles.loginContainer}>

          <span style={styles.loginText}>
            Already have an account?
          </span>

          <button
            type="button"
            onClick={() => router.push("/login")}
            disabled={isLoading}
            style={styles.loginButton}
          >
            Sign In
          </button>

        </div>


        {/* ==================================================
            FOOTER
        ================================================== */}

        <p style={styles.footer}>
          Secure analytics powered by MetricMind
        </p>

      </div>

    </main>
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
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f7fb",
    padding: "20px",
    fontFamily:
      "Arial, Helvetica, sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "430px",
    background: "#ffffff",
    borderRadius: "16px",
    padding: "40px",
    boxShadow:
      "0 10px 35px rgba(0, 0, 0, 0.08)",
    border: "1px solid #e8edf3",
    boxSizing: "border-box",
  },

  logoContainer: {
    textAlign: "center",
    marginBottom: "28px",
  },

  logo: {
    width: "58px",
    height: "58px",
    margin: "0 auto 12px",
    borderRadius: "14px",
    background: "#2563eb",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    fontWeight: "bold",
  },

  title: {
    margin: "0",
    fontSize: "28px",
    fontWeight: "700",
    color: "#172033",
  },

  subtitle: {
    margin: "7px 0 0",
    fontSize: "13px",
    color: "#718096",
  },

  heading: {
    margin: "0 0 8px",
    fontSize: "22px",
    fontWeight: "600",
    color: "#172033",
  },

  description: {
    margin: "0 0 24px",
    fontSize: "14px",
    color: "#718096",
    lineHeight: "1.5",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 14px",
    border: "1px solid #d6dde8",
    borderRadius: "8px",
    outline: "none",
    fontSize: "14px",
    color: "#172033",
    background: "#ffffff",
  },

  passwordHint: {
    margin: "-6px 0 2px",
    fontSize: "12px",
    color: "#718096",
  },

  errorBox: {
    background: "#fff1f2",
    border: "1px solid #fecdd3",
    color: "#be123c",
    padding: "12px 14px",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "18px",
  },

  successBox: {
    background: "#ecfdf5",
    border: "1px solid #a7f3d0",
    color: "#047857",
    padding: "12px 14px",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "18px",
  },

  registerButton: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.2s",
  },

  registerButtonDisabled: {
    background: "#93c5fd",
    cursor: "not-allowed",
  },

  loginContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "5px",
    marginTop: "24px",
    fontSize: "14px",
  },

  loginText: {
    color: "#718096",
  },

  loginButton: {
    border: "none",
    background: "transparent",
    color: "#2563eb",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    padding: "0",
  },

  footer: {
    textAlign: "center",
    margin: "25px 0 0",
    fontSize: "12px",
    color: "#9ca3af",
  },
};
