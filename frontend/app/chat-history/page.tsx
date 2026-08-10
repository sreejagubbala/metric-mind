"use client";

import DashboardLayout from "../../components/DashboardLayout";

export default function ChatHistoryPage() {
const conversations = [
{
question: "Give me the sales data",
answer: "Sales data was retrieved successfully.",
date: "Today",
},
{
question: "Show sales by region",
answer: "Regional sales analysis was generated.",
date: "Today",
},
{
question: "What is the total profit?",
answer: "Profit analysis was generated.",
date: "Yesterday",
},
{
question: "Show monthly revenue",
answer: "Monthly revenue analysis was generated.",
date: "Yesterday",
},
{
question: "Which category has the highest sales?",
answer: "Category sales analysis was generated.",
date: "2 days ago",
},
];

return ( <DashboardLayout title="Chat History">
<h2 style={{ marginTop: 0, color: "#111827" }}>
Chat History </h2>

  <p style={{ color: "#64748b", marginBottom: "25px" }}>
    View your previous MetricMind conversations.
  </p>

  <div
    style={{
      background: "#ffffff",
      border: "1px solid #e5e7eb",
      borderRadius: "12px",
      overflow: "hidden",
    }}
  >
    {conversations.map((conversation, index) => (
      <div
        key={index}
        style={{
          padding: "20px",
          borderBottom:
            index !== conversations.length - 1
              ? "1px solid #e5e7eb"
              : "none",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <h3
              style={{
                margin: "0 0 8px",
                color: "#111827",
                fontSize: "16px",
              }}
            >
              {conversation.question}
            </h3>

            <p style={{ margin: 0, color: "#64748b" }}>
              {conversation.answer}
            </p>
          </div>

          <span
            style={{
              color: "#94a3b8",
              fontSize: "13px",
              whiteSpace: "nowrap",
            }}
          >
            {conversation.date}
          </span>
        </div>
      </div>
    ))}
  </div>
</DashboardLayout>


);
}
