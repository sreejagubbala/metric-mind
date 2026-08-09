"use client";

export default function ChatHeader() {
  return (
    <div
      style={{
        padding: "18px 25px",
        background: "#ffffff",
        borderBottom: "1px solid #ddd",
      }}
    >
      <h2
        style={{
          margin: 0,
          fontSize: "22px",
        }}
      >
        MetricMind AI
      </h2>

      <p
        style={{
          margin: "5px 0 0",
          color: "#666",
          fontSize: "14px",
        }}
      >
        Ask questions about your business data
      </p>
    </div>
  );
}
