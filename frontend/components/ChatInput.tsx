"use client";

import {
  useState,
  KeyboardEvent,
} from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({
  onSend,
  disabled = false,
}: ChatInputProps) {
  const [message, setMessage] =
    useState("");

  function sendMessage() {
    const trimmed =
      message.trim();

    if (!trimmed || disabled) {
      return;
    }

    onSend(trimmed);
    setMessage("");
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLInputElement>
  ) {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      sendMessage();
    }
  }

  return (
    <div style={styles.container}>
      <input
        type="text"
        value={message}
        onChange={(event) =>
          setMessage(event.target.value)
        }
        onKeyDown={handleKeyDown}
        placeholder="Ask about your business data..."
        disabled={disabled}
        style={styles.input}
      />

      <button
        type="button"
        onClick={sendMessage}
        disabled={
          disabled ||
          !message.trim()
        }
        style={{
          ...styles.button,
          opacity:
            disabled ||
            !message.trim()
              ? 0.6
              : 1,
        }}
      >
        {disabled ? "..." : "Send"}
      </button>
    </div>
  );
}


const styles: {
  [key: string]: React.CSSProperties;
} = {
  container: {
    display: "flex",
    gap: "10px",
    padding: "15px",
    borderTop: "1px solid #e5eaf0",
    background: "#ffffff",
  },

  input: {
    flex: 1,
    height: "46px",
    border: "1px solid #cbd5e1",
    borderRadius: "9px",
    padding: "0 14px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
  },

  button: {
    height: "46px",
    padding: "0 22px",
    border: "none",
    borderRadius: "9px",
    background: "#2563eb",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
};
