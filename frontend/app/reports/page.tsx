"use client";

import DashboardLayout from "../../components/DashboardLayout";

export default function ReportsPage() {
const reports = [
{
title: "Sales Report",
description: "View sales performance and revenue analysis.",
icon: "💰",
},
{
title: "Profit Report",
description: "Analyze profit performance across regions and categories.",
icon: "📈",
},
{
title: "Orders Report",
description: "View order volume and order distribution.",
icon: "📦",
},
{
title: "Regional Report",
description: "Compare sales and performance across regions.",
icon: "🌎",
},
{
title: "Category Report",
description: "Analyze product category performance.",
icon: "🏷️",
},
{
title: "Monthly Revenue",
description: "Track revenue trends month by month.",
icon: "📅",
},
];

return ( <DashboardLayout title="Reports">
<h2 style={{ marginTop: 0, color: "#111827" }}>
Business Reports </h2>

  <p style={{ color: "#64748b" }}>
    Explore your MetricMind analytics reports.
  </p>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "20px",
      marginTop: "25px",
    }}
  >
    {reports.map((report) => (
      <div
        key={report.title}
        style={{
          background: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
          padding: "24px",
        }}
      >
        <div style={{ fontSize: "32px", marginBottom: "15px" }}>
          {report.icon}
        </div>

        <h3
          style={{
            margin: "0 0 10px",
            color: "#111827",
          }}
        >
          {report.title}
        </h3>

        <p style={{ color: "#64748b", lineHeight: 1.5 }}>
          {report.description}
        </p>

        <button
          style={{
            marginTop: "10px",
            padding: "9px 16px",
            border: "none",
            borderRadius: "7px",
            background: "#2563eb",
            color: "#ffffff",
            cursor: "pointer",
          }}
        >
          View Report
        </button>
      </div>
    ))}
  </div>
</DashboardLayout>

);
}
