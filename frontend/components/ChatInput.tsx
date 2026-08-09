"use client";

import { useState } from "react";

type ChatInputProps = {
  onSend: (message: string) => void;
  loading: boolean;
};

export default function ChatInput({
  onSend,
  loading,
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  function handleSend() {
    const trimmedMessage = message.trim();

    if (trimmedMessage === "" || loading) {
      return;
    }

    onSend(trimmedMessage);
    setMessage("");
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Enter") {
      handleSend();
    }
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "20px",
        background: "#ffffff",
        borderTop: "1px solid #ddd",
      }}
    >
      {/* File Upload */}
      <button
        type="button"
        style={{
          padding: "10px 14px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          background: "#ffffff",
          cursor: "pointer",
        }}
      >
        📎
      </button>

      {/* Voice */}
      <button
        type="button"
        style={{
          padding: "10px 14px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          background: "#ffffff",
          cursor: "pointer",
        }}
      >
        🎤
      </button>

      {/* Input */}
      <input
        type="text"
        value={message}
        onChange={(event) =>
          setMessage(event.target.value)
        }
        onKeyDown={handleKeyDown}
        placeholder="Ask a business question..."
        disabled={loading}
        style={{
          flex: 1,
          padding: "14px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          fontSize: "16px",
          outline: "none",
        }}
      />

      {/* Send */}
      <button
        type="button"
        onClick={handleSend}
        disabled={loading}
        style={{
          background: loading
            ? "#9ca3af"
            : "#2563eb",
          color: "#ffffff",
          border: "none",
          padding: "14px 25px",
          borderRadius: "10px",
          cursor: loading
            ? "not-allowed"
            : "pointer",
        }}
      >
        {loading ? "Sending..." : "Send"}
      </button>
    </div>
  );
}
