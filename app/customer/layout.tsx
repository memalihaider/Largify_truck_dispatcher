"use client";

import DashboardLayout from "@/components/dashboard-layout";

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout portalType="customer">{children}</DashboardLayout>;
}
