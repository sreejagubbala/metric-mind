"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();

  // ==========================================================
  // STATE
  // ==========================================================

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

<<<<<<< HEAD
    import { login } from "../services/auth";
    async function handleLogin() {

    const result = await login(
        email,
        password
    );

    console.log(result);

}
=======
>>>>>>> main

  // ==========================================================
  // LOGIN
  // ==========================================================

  async function handleLogin(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");

    // --------------------------------------------------------
    // Validate inputs
    // --------------------------------------------------------

    if (!email.trim() || !password.trim()) {
      setError(
        "Please enter your email and password."
      );
      return;
    }

    setLoading(true);

    try {
      // ------------------------------------------------------
      // FastAPI OAuth2PasswordRequestForm
      //
      // FastAPI expects:
      // username
      // password
      //
      // We use the username field to send the email.
      // ------------------------------------------------------

      const formData = new URLSearchParams();

      formData.append(
        "username",
        email.trim()
      );

      formData.append(
        "password",
        password
      );

      // ------------------------------------------------------
      // Send request to FastAPI
      // ------------------------------------------------------

      const response = await fetch(
        "http://localhost:8000/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/x-www-form-urlencoded",
          },

          body: formData.toString(),
        }
      );

      // ------------------------------------------------------
      // Read response
      // ------------------------------------------------------

      const data = await response.json();

      // ------------------------------------------------------
      // Handle backend error
      // ------------------------------------------------------

      if (!response.ok) {
        throw new Error(
          data.detail ||
          "Invalid email or password."
        );
      }

      // ------------------------------------------------------
      // Make sure token exists
      // ------------------------------------------------------

      if (!data.access_token) {
        throw new Error(
          "Login succeeded, but no access token was returned."
        );
      }

      // ------------------------------------------------------
      // Store JWT
      // ------------------------------------------------------

      localStorage.setItem(
        "access_token",
        data.access_token
      );

      // ------------------------------------------------------
      // Store login email
      // ------------------------------------------------------

      localStorage.setItem(
        "metricmind_login_email",
        email.trim()
      );

      // ------------------------------------------------------
      // Store username
      // ------------------------------------------------------

      if (data.username) {
        localStorage.setItem(
          "metricmind_profile_username",
          data.username
        );
      }

      // ------------------------------------------------------
      // Store complete user profile
      // ------------------------------------------------------

      if (data.user) {
        localStorage.setItem(
          "metricmind_profile",
          JSON.stringify(data.user)
        );
      }

      // ------------------------------------------------------
      // Go to dashboard
      // ------------------------------------------------------

      router.push("/dashboard");

    } catch (err) {

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(
          "Something went wrong. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  }


  // ==========================================================
  // CREATE ACCOUNT
  // ==========================================================

  function handleCreateAccount() {
    router.push("/register");
  }


  // ==========================================================
  // FORGOT PASSWORD
  // ==========================================================

  function handleForgotPassword() {
    router.push("/forgot-password");
  }


  // ==========================================================
  // UI
  // ==========================================================

  return (
    <div style={styles.page}>

      <div style={styles.card}>

        {/* Logo */}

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


        {/* Heading */}

        <div style={styles.headingContainer}>

          <h2 style={styles.heading}>
            Welcome Back
          </h2>

          <p style={styles.description}>
            Sign in to access your analytics dashboard.
          </p>

        </div>


        {/* Error */}

        {error && (
          <div style={styles.errorBox}>
            {error}
          </div>
        )}


        {/* Login Form */}

        <form
          onSubmit={handleLogin}
          style={styles.form}
        >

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
              onChange={(e) =>
                setEmail(e.target.value)
              }
              style={styles.input}
              disabled={loading}
              autoComplete="email"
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              style={styles.input}
              disabled={loading}
              autoComplete="current-password"
            />

          </div>


          {/* Forgot Password */}

          <div style={styles.forgotContainer}>

            <button
              type="button"
              style={styles.forgotButton}
              onClick={handleForgotPassword}
            >
              Forgot password?
            </button>

          </div>


          {/* Login Button */}

          <button
            type="submit"
            style={{
              ...styles.loginButton,

              ...(loading
                ? styles.loginButtonDisabled
                : {}),
            }}
            disabled={loading}
          >
            {loading
              ? "Signing in..."
              : "Sign In"}
          </button>

        </form>


        {/* Create Account */}

        <div style={styles.registerContainer}>

          <span style={styles.registerText}>
            Don't have an account?
          </span>

          <button
            type="button"
            onClick={handleCreateAccount}
            style={styles.registerButton}
          >
            Create an account
          </button>

        </div>


        {/* Footer */}

        <p style={styles.footer}>
          Secure analytics powered by MetricMind
        </p>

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
  },

  logoContainer: {
    textAlign: "center",
    marginBottom: "30px",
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

  headingContainer: {
    marginBottom: "24px",
  },

  heading: {
    margin: "0 0 8px",
    fontSize: "22px",
    fontWeight: "600",
    color: "#172033",
  },

  description: {
    margin: "0",
    fontSize: "14px",
    color: "#718096",
    lineHeight: "1.5",
  },

  errorBox: {
    background: "#fff1f2",
    border: "1px solid #fecdd3",
    color: "#be123c",
    padding: "12px 14px",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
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

  forgotContainer: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "-5px",
  },

  forgotButton: {
    border: "none",
    background: "transparent",
    color: "#2563eb",
    cursor: "pointer",
    fontSize: "13px",
    padding: "0",
  },

  loginButton: {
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

  loginButtonDisabled: {
    background: "#93c5fd",
    cursor: "not-allowed",
  },

  registerContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "5px",
    marginTop: "24px",
    fontSize: "14px",
  },

  registerText: {
    color: "#718096",
  },

  registerButton: {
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
