"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import ChatHistory, {
  Message,
} from "../../components/ChatHistory";

import ChatInput from "../../components/ChatInput";

interface SavedChat {
  id: number;
  question: string;
  answer: string;
  chartType?: string;
  chartTitle?: string;
  chartData?: any[];
  timestamp: string;
}

export default function ChatPage() {
  const router = useRouter();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hello! I'm MetricMind AI. Ask me anything about your sales, profit, orders, regions, or categories.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  async function handleSend(message: string) {
    if (!message.trim() || loading) {
      return;
    }

    /*
     * ======================================================
     * USER MESSAGE
     * ======================================================
     */

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: message,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setLoading(true);

    try {
      /*
       * ====================================================
       * GET TOKEN
       * ====================================================
       */

      const token =
        localStorage.getItem("access_token");

      /*
       * ====================================================
       * CALL BACKEND
       * ====================================================
       */

      const response = await fetch(
        "http://localhost:8000/ai/ask",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",

            ...(token
              ? {
                  Authorization:
                    `Bearer ${token}`,
                }
              : {}),
          },

          body: JSON.stringify({
            question: message,
          }),
        }
      );

      const data = await response.json();

      /*
       * ====================================================
       * ERROR
       * ====================================================
       */

      if (!response.ok) {
        throw new Error(
          data.detail ||
            "Failed to get AI response."
        );
      }

      /*
       * ====================================================
       * AI RESPONSE
       * ====================================================
       */

      const chartType =
        data.chart_type ||
        data.visualization ||
        "none";

      const chartTitle =
        data.chart_title ||
        createChartTitle(
          message,
          chartType
        );

      const chartData =
        Array.isArray(data.data)
          ? data.data
          : [];

      const answer =
        data.answer ||
        "No answer returned.";

      const assistantMessage: Message = {
        id: Date.now() + 1,

        role: "assistant",

        content: answer,

        /*
         * Keep chart functionality.
         */
        chartType: chartType,

        chartTitle: chartTitle,

        chartData: chartData,
      };

      setMessages((previous) => [
        ...previous,
        assistantMessage,
      ]);

      /*
       * ====================================================
       * SAVE CHAT HISTORY
       * ====================================================
       *
       * The actual question asked by the user is saved.
       */

      const savedChat: SavedChat = {
        id: Date.now(),

        question: message,

        answer: answer,

        chartType: chartType,

        chartTitle: chartTitle,

        chartData: chartData,

        timestamp:
          new Date().toISOString(),
      };

      /*
       * Get existing history.
       */

      const existingHistory =
        localStorage.getItem(
          "metricmind_chat_history"
        );

      let history: SavedChat[] = [];

      if (existingHistory) {
        try {
          const parsed =
            JSON.parse(existingHistory);

          if (Array.isArray(parsed)) {
            history = parsed;
          }
        } catch {
          history = [];
        }
      }

      /*
       * Add newest question at the beginning.
       */

      history.unshift(savedChat);

      /*
       * Keep latest 50 conversations.
       */

      history = history.slice(0, 50);

      /*
       * Save history.
       */

      localStorage.setItem(
        "metricmind_chat_history",
        JSON.stringify(history)
      );
    } catch (error) {
      console.error(
        "Chat error:",
        error
      );

      const errorMessage: Message = {
        id: Date.now() + 1,

        role: "assistant",

        content:
          error instanceof Error
            ? `Error: ${error.message}`
            : "Sorry, something went wrong.",
      };

      setMessages((previous) => [
        ...previous,
        errorMessage,
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.page}>
      <div style={styles.container}>

        {/* HEADER */}

        <header style={styles.header}>
          <div>
            <h1 style={styles.title}>
              MetricMind AI
            </h1>

            <p style={styles.subtitle}>
              Ask questions about your business data
            </p>
          </div>

          <div style={styles.headerButtons}>
            <button
              type="button"
              style={styles.historyButton}
              onClick={() => {
                router.push("/chat-history");
              }}
            >
              Chat History
            </button>

            <button
              type="button"
              style={styles.dashboardButton}
              onClick={() => {
                router.push("/dashboard");
              }}
            >
              Dashboard
            </button>
          </div>
        </header>

        {/* CHAT */}

        <section style={styles.chatCard}>
          <ChatHistory
            messages={messages}
            loading={loading}
          />

          <ChatInput
            onSend={handleSend}
            disabled={loading}
          />
        </section>
      </div>
    </main>
  );
}

/*
 * ==========================================================
 * CHART TITLE
 * ==========================================================
 */

function createChartTitle(
  question: string,
  chartType?: string
): string {
  const text =
    question.toLowerCase().trim();

  if (
    text.includes("sales by region")
  ) {
    return "Sales by Region";
  }

  if (
    text.includes("profit by region")
  ) {
    return "Profit by Region";
  }

  if (
    text.includes("orders by region")
  ) {
    return "Orders by Region";
  }

  if (
    text.includes("sales by category") ||
    text.includes("categories")
  ) {
    return "Sales by Category";
  }

  if (
    text.includes("orders by category")
  ) {
    return "Orders by Category";
  }

  if (
    text.includes("monthly revenue")
  ) {
    return "Monthly Revenue";
  }

  if (
    text.includes("monthly sales")
  ) {
    return "Monthly Sales";
  }

  if (
    text.includes("sales distribution")
  ) {
    return "Sales Distribution";
  }

  if (
    text.includes("sales vs profit") ||
    text.includes(
      "correlation between sales and profit"
    )
  ) {
    return "Sales vs Profit";
  }

  if (
    text.includes("discount vs profit")
  ) {
    return "Discount vs Profit";
  }

  if (
    text.includes("quantity vs sales")
  ) {
    return "Quantity vs Sales";
  }

  if (chartType === "line") {
    return "Trend";
  }

  if (chartType === "pie") {
    return "Distribution";
  }

  if (chartType === "scatter") {
    return "Relationship";
  }

  if (chartType === "bar") {
    return "Analytics";
  }

  return "";
}

/*
 * ==========================================================
 * STYLES
 * ==========================================================
 */

const styles: {
  [key: string]: React.CSSProperties;
} = {
  page: {
    minHeight: "100vh",
    background: "#ffffff",
    padding: "30px 20px",
    fontFamily:
      "Arial, Helvetica, sans-serif",
    boxSizing: "border-box",
  },

  container: {
    maxWidth: "1000px",
    margin: "0 auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    gap: "20px",
  },

  title: {
    margin: "0",
    fontSize: "28px",
    fontWeight: "700",
    color: "#172033",
  },

  subtitle: {
    margin: "6px 0 0",
    color: "#718096",
    fontSize: "14px",
  },

  headerButtons: {
    display: "flex",
    gap: "10px",
  },

  historyButton: {
    border: "1px solid #d1d5db",
    background: "#ffffff",
    color: "#172033",
    padding: "11px 18px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },

  dashboardButton: {
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    padding: "11px 18px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },

  chatCard: {
    background: "#ffffff",
    border:
      "1px solid #e5eaf0",
    borderRadius: "14px",
    minHeight: "650px",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    boxShadow:
      "0 8px 25px rgba(0, 0, 0, 0.06)",
  },
};