"use client";

type Message = {
  sender: "AI" | "You";
  text: string;
};

type ChatBoxProps = {
  messages: Message[];
};

export default function ChatBox({
  messages,
}: ChatBoxProps) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "1000px",
        margin: "0 auto",
        background: "#ffffff",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        minHeight: "400px",
      }}
    >
      {messages.map((message, index) => {
        const isUser = message.sender === "You";

        return (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: isUser
                ? "flex-end"
                : "flex-start",
              marginBottom: "18px",
            }}
          >
            <div
              style={{
                maxWidth: "70%",
                padding: "12px 16px",
                borderRadius: "12px",
                background: isUser
                  ? "#2563eb"
                  : "#f1f5f9",
                color: isUser
                  ? "#ffffff"
                  : "#111827",
              }}
            >
              <strong
                style={{
                  display: "block",
                  marginBottom: "5px",
                }}
              >
                {message.sender}
              </strong>

              <p
                style={{
                  margin: 0,
                  whiteSpace: "pre-wrap",
                  lineHeight: "1.5",
                }}
              >
                {message.text}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}