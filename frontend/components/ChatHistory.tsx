"use client";

import { Message } from "../app/chat/page";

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
      {messages.map((message) => (
        <div
          key={message.id}
          style={{
            ...styles.messageRow,
            ...(message.role === "user"
              ? styles.userRow
              : styles.assistantRow),
          }}
        >
          <div
            style={{
              ...styles.avatar,
              ...(message.role === "user"
                ? styles.userAvatar
                : styles.assistantAvatar),
            }}
          >
            {message.role === "user" ? "U" : "M"}
          </div>

          <div
            style={{
              ...styles.message,
              ...(message.role === "user"
                ? styles.userMessage
                : styles.assistantMessage),
            }}
          >
            <div style={styles.role}>
              {message.role === "user" ? "You" : "MetricMind AI"}
            </div>

            <div style={styles.content}>
              {message.content}
            </div>
          </div>
        </div>
      ))}

      {loading && (
        <div style={styles.messageRow}>
          <div style={styles.avatar}>M</div>

          <div style={styles.assistantMessage}>
            <div style={styles.role}>MetricMind AI</div>

            <div style={styles.loading}>
              Thinking...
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
    minHeight: "520px",
    maxHeight: "580px",
  },

  messageRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    marginBottom: "20px",
  },

  userRow: {
    flexDirection: "row-reverse",
  },

  assistantRow: {
    flexDirection: "row",
  },

  avatar: {
    width: "36px",
    height: "36px",
    minWidth: "36px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#2563eb",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "700",
  },

  userAvatar: {
    background: "#172033",
  },

  assistantAvatar: {
    background: "#2563eb",
  },

  message: {
    maxWidth: "75%",
    padding: "13px 16px",
    borderRadius: "12px",
    lineHeight: "1.5",
  },

  userMessage: {
    background: "#2563eb",
    color: "#ffffff",
    borderTopRightRadius: "4px",
  },

  assistantMessage: {
    background: "#f1f5f9",
    color: "#172033",
    borderTopLeftRadius: "4px",
  },

  role: {
    fontSize: "12px",
    fontWeight: "700",
    marginBottom: "5px",
    opacity: 0.75,
  },

  content: {
    fontSize: "14px",
    whiteSpace: "pre-wrap",
  },

  loading: {
    fontSize: "14px",
    color: "#64748b",
    fontStyle: "italic",
  },
};
