"use client";

import ChartRenderer from "./ChartRenderer";

export interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;

  chartType?: string | null;
  chartTitle?: string | null;
  chartData?: any[];
}

interface ChatHistoryProps {
  messages: Message[];
  loading: boolean;
}

export default function ChatHistory({
  messages,
  loading,
}: ChatHistoryProps) {
  return (
    <div style={styles.container}>
      {messages.map((message) => {
        const isUser =
          message.role === "user";

        return (
          <div
            key={message.id}
            style={
              isUser
                ? styles.userRow
                : styles.assistantRow
            }
          >
            {/* Avatar */}
            <div
              style={
                isUser
                  ? styles.userAvatar
                  : styles.assistantAvatar
              }
            >
              {isUser ? "U" : "M"}
            </div>

            {/* Message content */}
            <div style={styles.messageWrapper}>
              <div style={styles.senderName}>
                {isUser
                  ? "You"
                  : "MetricMind AI"}
              </div>

              <div
                style={
                  isUser
                    ? styles.userMessage
                    : styles.assistantMessage
                }
              >
                {message.content}
              </div>

              {/* Chart */}
              {!isUser &&
                message.chartType &&
                message.chartType !== "none" &&
                Array.isArray(
                  message.chartData
                ) &&
                message.chartData.length >
                  0 && (
                  <ChartRenderer
                    chartType={
                      message.chartType
                    }
                    chartTitle={
                      message.chartTitle
                    }
                    data={
                      message.chartData
                    }
                  />
                )}
            </div>
          </div>
        );
      })}

      {/* Loading message */}
      {loading && (
        <div style={styles.assistantRow}>
          <div style={styles.assistantAvatar}>
            M
          </div>

          <div style={styles.messageWrapper}>
            <div style={styles.senderName}>
              MetricMind AI
            </div>

            <div style={styles.assistantMessage}>
              Analyzing your data...
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


const styles: {
  [key: string]: React.CSSProperties;
} = {
  container: {
    flex: 1,
    padding: "25px",
    overflowY: "auto",
    minHeight: "500px",
    boxSizing: "border-box",
  },

  userRow: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "flex-start",
    gap: "10px",
    marginBottom: "22px",
  },

  assistantRow: {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: "10px",
    marginBottom: "28px",
  },

  userAvatar: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    background: "#2563eb",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: "700",
    flexShrink: 0,
  },

  assistantAvatar: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    background: "#172033",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: "700",
    flexShrink: 0,
  },

  messageWrapper: {
    maxWidth: "760px",
    width: "100%",
  },

  senderName: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#374151",
    marginBottom: "6px",
  },

  userMessage: {
    display: "inline-block",
    background: "#2563eb",
    color: "#ffffff",
    padding: "11px 15px",
    borderRadius: "14px",
    fontSize: "14px",
    lineHeight: "1.5",
  },

  assistantMessage: {
    display: "inline-block",
    background: "#f8fafc",
    color: "#172033",
    border: "1px solid #e5eaf0",
    padding: "11px 15px",
    borderRadius: "14px",
    fontSize: "14px",
    lineHeight: "1.5",
  },
};
