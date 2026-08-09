"use client";

import { FormEvent, useState } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({
  onSend,
  disabled = false,
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || disabled) {
      return;
    }

    onSend(trimmedMessage);
    setMessage("");
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Ask MetricMind about your data..."
        disabled={disabled}
        style={styles.input}
      />

      <button
        type="submit"
        disabled={disabled || !message.trim()}
        style={{
          ...styles.button,
          ...(disabled || !message.trim()
            ? styles.disabledButton
            : {}),
        }}
      >
        {disabled ? "..." : "Send"}
      </button>
    </form>
  );
}

const styles: {
  [key: string]: React.CSSProperties;
} = {
  form: {
    display: "flex",
    gap: "10px",
    padding: "18px",
    borderTop: "1px solid #e5eaf0",
    background: "#ffffff",
  },

  input: {
    flex: 1,
    minWidth: 0,
    padding: "13px 15px",
    border: "1px solid #d6dde8",
    borderRadius: "8px",
    outline: "none",
    fontSize: "14px",
    color: "#172033",
  },

  button: {
    minWidth: "80px",
    padding: "13px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },

  disabledButton: {
    background: "#94a3b8",
    cursor: "not-allowed",
  },
};
