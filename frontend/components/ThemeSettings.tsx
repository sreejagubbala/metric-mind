"use client";

import React, { useState } from "react";

export default function ThemeSettings() {
const [theme, setTheme] = useState("Light");

return (
<div
style={{
background: "#ffffff",
border: "1px solid #e5e7eb",
borderRadius: "12px",
padding: "24px",
marginBottom: "20px",
}}
>
<h3 style={{ marginTop: 0, color: "#111827" }}>
Theme Settings </h3>

  <p style={{ color: "#64748b" }}>
    Choose your preferred application theme.
  </p>

  <select
    value={theme}
    onChange={(e) => setTheme(e.target.value)}
    style={{
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #d1d5db",
    }}
  >
    <option value="Light">Light</option>
    <option value="Dark">Dark</option>
    <option value="System">System</option>
  </select>
</div>

);
}
