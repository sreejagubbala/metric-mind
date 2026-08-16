"use client";

import DashboardLayout from "../../components/DashboardLayout";
import UserProfile from "../../components/UserProfile";

export default function ProfilePage() {
return ( <DashboardLayout title="My Profile">
<h2 style={{ marginTop: 0, color: "#111827" }}>
My Profile </h2>

  <p style={{ color: "#64748b", marginBottom: "25px" }}>
    View and manage your account information.
  </p>

  <UserProfile />
</DashboardLayout>


);
}
