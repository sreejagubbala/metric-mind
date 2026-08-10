"use client";

import React, { useState } from "react";

export default function NotificationSettings() {
const [notifications, setNotifications] = useState(true);

return (
<div
style={{
background: "#ffffff",
border: "1px solid #e5e7eb",
borderRadius: "12px",
padding: "24px",
}}
>
<h3 style={{ marginTop: 0, color: "#111827" }}>
Notification Settings </h3>

  <label
    style={{
      display: "flex",
      alignItems: "center",
      gap: "10px",
      color: "#374151",
    }}
  >
    <input
      type="checkbox"
      checked={notifications}
      onChange={(e) => setNotifications(e.target.checked)}
    />

    Enable notifications
  </label>
</div>


);
}
