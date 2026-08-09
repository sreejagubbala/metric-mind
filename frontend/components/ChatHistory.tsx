"use client";

export default function ChatHistory() {
  return (
    <div
      style={{
        width: "240px",
        minWidth: "240px",
        height: "100vh",
        background: "#f5f5f5",
        padding: "20px",
        borderRight: "1px solid #ddd",
        boxSizing: "border-box",
      }}
    >
      <h3
        style={{
          marginTop: 0,
          marginBottom: "20px",
        }}
      >
        Recent Chats
      </h3>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
        }}
      >
        <li
          style={{
            padding: "12px",
            marginBottom: "8px",
            background: "#ffffff",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Revenue Analysis
        </li>

        <li
          style={{
            padding: "12px",
            marginBottom: "8px",
            background: "#ffffff",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Sales Dashboard
        </li>

        <li
          style={{
            padding: "12px",
            marginBottom: "8px",
            background: "#ffffff",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Europe Report
        </li>

        <li
          style={{
            padding: "12px",
            marginBottom: "8px",
            background: "#ffffff",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Profit Summary
        </li>
      </ul>
    </div>
  );
}
