"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface SavedChat {
  id: number;
  question: string;
  answer: string;
  chartType?: string;
  chartTitle?: string;
  chartData?: any[];
  timestamp: string;
}

export default function ChatHistoryPage() {
  const router = useRouter();

  const [history, setHistory] =
    useState<SavedChat[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  function loadHistory() {
    try {
      const saved =
        localStorage.getItem(
          "metricmind_chat_history"
        );

      if (!saved) {
        setHistory([]);
        return;
      }

      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        setHistory(parsed);
      } else {
        setHistory([]);
      }
    } catch (error) {
      console.error(
        "Failed to load chat history:",
        error
      );

      setHistory([]);
    } finally {
      setLoading(false);
    }
  }

  function clearHistory() {
    const confirmed =
      window.confirm(
        "Are you sure you want to clear all chat history?"
      );

    if (!confirmed) {
      return;
    }

    localStorage.removeItem(
      "metricmind_chat_history"
    );

    setHistory([]);
  }

  function formatDate(
    timestamp: string
  ) {
    const date =
      new Date(timestamp);

    const now = new Date();

    const today =
      now.toDateString() ===
      date.toDateString();

    const yesterday =
      new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - 1
      ).toDateString() ===
      date.toDateString();

    if (today) {
      return "Today";
    }

    if (yesterday) {
      return "Yesterday";
    }

    const difference =
      Math.floor(
        (now.getTime() -
          date.getTime()) /
          (1000 * 60 * 60 * 24)
      );

    if (difference < 7) {
      return `${difference} days ago`;
    }

    return date.toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  }

  function formatTime(
    timestamp: string
  ) {
    return new Date(
      timestamp
    ).toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  }

  return (
    <main style={styles.page}>

      {/* HEADER */}

      <header style={styles.header}>
        <div>
          <h1 style={styles.headerTitle}>
            Chat History
          </h1>
        </div>

        <div style={styles.headerActions}>
          <button
            type="button"
            onClick={() =>
              router.push("/chat")
            }
            style={styles.chatButton}
          >
            New Chat
          </button>

          <button
            type="button"
            onClick={() =>
              router.push("/dashboard")
            }
            style={styles.dashboardButton}
          >
            Dashboard
          </button>
        </div>
      </header>

      {/* CONTENT */}

      <section style={styles.content}>

        <div style={styles.titleSection}>
          <div>
            <h2 style={styles.pageTitle}>
              Chat History
            </h2>

            <p style={styles.subtitle}>
              View your previous MetricMind
              conversations.
            </p>
          </div>

          {history.length > 0 && (
            <button
              type="button"
              onClick={clearHistory}
              style={styles.clearButton}
            >
              Clear History
            </button>
          )}
        </div>

        {/* LOADING */}

        {loading ? (
          <div style={styles.emptyCard}>
            <div style={styles.emptyIcon}>
              💬
            </div>

            <h3 style={styles.emptyTitle}>
              Loading chat history...
            </h3>
          </div>
        ) : history.length === 0 ? (

          /* EMPTY */

          <div style={styles.emptyCard}>
            <div style={styles.emptyIcon}>
              💬
            </div>

            <h3 style={styles.emptyTitle}>
              No conversations yet
            </h3>

            <p style={styles.emptyText}>
              Start a conversation with
              MetricMind AI and your questions
              will appear here.
            </p>

            <button
              type="button"
              onClick={() =>
                router.push("/chat")
              }
              style={styles.startButton}
            >
              Start a Conversation
            </button>
          </div>

        ) : (

          /* HISTORY */

          <div style={styles.historyCard}>

            {history.map(
              (chat, index) => (
                <div
                  key={chat.id}
                  style={{
                    ...styles.historyItem,
                    borderBottom:
                      index ===
                      history.length - 1
                        ? "none"
                        : "1px solid #e5e7eb",
                  }}
                >

                  <div
                    style={
                      styles.questionSection
                    }
                  >
                    <div
                      style={
                        styles.questionIcon
                      }
                    >
                      ?
                    </div>

                    <div
                      style={
                        styles.questionContent
                      }
                    >
                      <h3
                        style={
                          styles.question
                        }
                      >
                        {chat.question}
                      </h3>

                      <p
                        style={
                          styles.answer
                        }
                      >
                        {chat.answer}
                      </p>

                      {chat.chartType &&
                        chat.chartType !==
                          "none" && (
                          <div
                            style={
                              styles.chartBadge
                            }
                          >
                            📊{" "}
                            {chat.chartTitle ||
                              "Chart generated"}
                          </div>
                        )}
                    </div>
                  </div>

                  <div
                    style={
                      styles.dateSection
                    }
                  >
                    <span
                      style={
                        styles.date
                      }
                    >
                      {formatDate(
                        chat.timestamp
                      )}
                    </span>

                    <span
                      style={
                        styles.time
                      }
                    >
                      {formatTime(
                        chat.timestamp
                      )}
                    </span>
                  </div>

                </div>
              )
            )}

          </div>
        )}

      </section>
    </main>
  );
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
    fontFamily:
      "Arial, Helvetica, sans-serif",
  },

  header: {
    height: "78px",
    background: "#ffffff",
    borderBottom:
      "1px solid #e5e7eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 35px",
    boxSizing: "border-box",
  },

  headerTitle: {
    margin: 0,
    fontSize: "28px",
    fontWeight: 700,
    color: "#172033",
  },

  headerActions: {
    display: "flex",
    gap: "10px",
  },

  chatButton: {
    padding: "10px 18px",
    border:
      "1px solid #d1d5db",
    borderRadius: "8px",
    background: "#ffffff",
    color: "#172033",
    fontWeight: 600,
    cursor: "pointer",
  },

  dashboardButton: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",
  },

  content: {
    padding: "38px 40px",
    maxWidth: "1500px",
    margin: "0 auto",
  },

  titleSection: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "28px",
  },

  pageTitle: {
    margin: 0,
    fontSize: "30px",
    fontWeight: 700,
    color: "#172033",
  },

  subtitle: {
    margin: "5px 0 0",
    color: "#64748b",
    fontSize: "16px",
  },

  clearButton: {
    padding: "10px 18px",
    border:
      "1px solid #fecaca",
    borderRadius: "8px",
    background: "#ffffff",
    color: "#dc2626",
    fontWeight: 600,
    cursor: "pointer",
  },

  historyCard: {
    background: "#ffffff",
    border:
      "1px solid #dfe4ea",
    borderRadius: "14px",
    overflow: "hidden",
  },

  historyItem: {
    padding: "25px 28px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "25px",
  },

  questionSection: {
    display: "flex",
    gap: "16px",
    flex: 1,
    minWidth: 0,
  },

  questionIcon: {
    width: "38px",
    height: "38px",
    minWidth: "38px",
    borderRadius: "50%",
    background: "#eff6ff",
    color: "#2563eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: 700,
  },

  questionContent: {
    flex: 1,
    minWidth: 0,
  },

  question: {
    margin: 0,
    color: "#172033",
    fontSize: "17px",
    fontWeight: 700,
    lineHeight: 1.4,
  },

  answer: {
    margin:
      "7px 0 0",
    color: "#64748b",
    fontSize: "15px",
    lineHeight: 1.5,
  },

  chartBadge: {
    display: "inline-block",
    marginTop: "12px",
    padding: "6px 10px",
    background: "#eff6ff",
    color: "#2563eb",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: 600,
  },

  dateSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    minWidth: "100px",
  },

  date: {
    color: "#64748b",
    fontSize: "14px",
    whiteSpace: "nowrap",
  },

  time: {
    marginTop: "5px",
    color: "#94a3b8",
    fontSize: "12px",
  },

  emptyCard: {
    minHeight: "350px",
    background: "#ffffff",
    border:
      "1px solid #e5e7eb",
    borderRadius: "14px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "40px",
    boxSizing: "border-box",
  },

  emptyIcon: {
    fontSize: "50px",
    marginBottom: "15px",
  },

  emptyTitle: {
    margin: 0,
    color: "#172033",
    fontSize: "21px",
  },

  emptyText: {
    maxWidth: "500px",
    color: "#64748b",
    fontSize: "15px",
    lineHeight: 1.6,
    margin:
      "8px 0 20px",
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
