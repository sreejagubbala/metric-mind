"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface DashboardLayoutProps {
children?: React.ReactNode;
title?: string;
}

export default function DashboardLayout({
children,
title = "MetricMind",
}: DashboardLayoutProps) {
const pathname = usePathname();

const menuItems = [
{
name: "Dashboard",
href: "/dashboard",
icon: "📊",
},
{
name: "Reports",
href: "/reports",
icon: "📈",
},
{
name: "Chat",
href: "/chat",
icon: "💬",
},
{
name: "Chat History",
href: "/chat-history",
icon: "🕘",
},
{
name: "Profile",
href: "/profile",
icon: "👤",
},
{
name: "Settings",
href: "/settings",
icon: "⚙️",
},
];

return (
<div
style={{
minHeight: "100vh",
display: "flex",
background: "#f8fafc",
}}
>
<aside
style={{
width: "240px",
background: "#ffffff",
borderRight: "1px solid #e5e7eb",
padding: "24px 16px",
position: "fixed",
top: 0,
bottom: 0,
left: 0,
}}
>
<div
style={{
fontSize: "22px",
fontWeight: "700",
color: "#2563eb",
marginBottom: "35px",
paddingLeft: "12px",
}}
>
MetricMind </div>
    <nav>
      {menuItems.map((item) => {
        const active = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 14px",
              marginBottom: "6px",
              borderRadius: "8px",
              textDecoration: "none",
              color: active ? "#2563eb" : "#475569",
              background: active ? "#eff6ff" : "transparent",
              fontWeight: active ? "600" : "500",
            }}
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  </aside>

  <main
    style={{
      marginLeft: "240px",
      width: "calc(100% - 240px)",
      minHeight: "100vh",
    }}
  >
    <header
      style={{
        height: "70px",
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 30px",
      }}
    >
      <h1
        style={{
          fontSize: "22px",
          fontWeight: "600",
          color: "#111827",
          margin: 0,
        }}
      >
        {title}
      </h1>

      <Link
        href="/profile"
        style={{
          textDecoration: "none",
          color: "#374151",
          fontWeight: "500",
        }}
      >
        👤 Profile
      </Link>
    </header>

    <section
      style={{
        padding: "30px",
      }}
    >
      {children}
    </section>
  </main>
</div>

);
}
