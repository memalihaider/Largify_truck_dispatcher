"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import {
  LayoutDashboard, Building2, Key, CreditCard, BarChart3, Settings, Users,
  Truck, UserCheck, Package, FileText, DollarSign, Fuel, Wrench, Bell,
  HelpCircle, LogOut, ChevronLeft, ChevronRight, MapPin, ClipboardList,
  Shield, Globe, Menu, X
} from "lucide-react";

interface SidebarItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const superAdminItems: SidebarItem[] = [
  { label: "Dashboard", href: "/super-admin", icon: <LayoutDashboard size={20} /> },
  { label: "Companies", href: "/super-admin/companies", icon: <Building2 size={20} /> },
  { label: "Subscriptions", href: "/super-admin/subscriptions", icon: <CreditCard size={20} /> },
  { label: "License Keys", href: "/super-admin/licenses", icon: <Key size={20} /> },
  { label: "Analytics", href: "/super-admin/analytics", icon: <BarChart3 size={20} /> },
  { label: "Support Tickets", href: "/super-admin/tickets", icon: <HelpCircle size={20} /> },
  { label: "Settings", href: "/super-admin/settings", icon: <Settings size={20} /> },
];

const companyAdminItems: SidebarItem[] = [
  { label: "Dashboard", href: "/admin", icon: <LayoutDashboard size={20} /> },
  { label: "Dispatch Board", href: "/admin/dispatch", icon: <ClipboardList size={20} /> },
  { label: "Loads", href: "/admin/loads", icon: <Package size={20} /> },
  { label: "Fleet", href: "/admin/fleet", icon: <Truck size={20} /> },
  { label: "Drivers", href: "/admin/drivers", icon: <UserCheck size={20} /> },
  { label: "Shipments", href: "/admin/shipments", icon: <MapPin size={20} /> },
  { label: "Customers", href: "/admin/customers", icon: <Users size={20} /> },
  { label: "Invoices", href: "/admin/invoices", icon: <FileText size={20} /> },
  { label: "Expenses", href: "/admin/expenses", icon: <DollarSign size={20} /> },
  { label: "Settlements", href: "/admin/settlements", icon: <DollarSign size={20} /> },
  { label: "Fuel", href: "/admin/fuel", icon: <Fuel size={20} /> },
  { label: "Maintenance", href: "/admin/maintenance", icon: <Wrench size={20} /> },
  { label: "Reports", href: "/admin/reports", icon: <BarChart3 size={20} /> },
  { label: "Users", href: "/admin/users", icon: <Shield size={20} /> },
  { label: "Settings", href: "/admin/settings", icon: <Settings size={20} /> },
];

const customerItems: SidebarItem[] = [
  { label: "Dashboard", href: "/customer", icon: <LayoutDashboard size={20} /> },
  { label: "Shipments", href: "/customer/shipments", icon: <Package size={20} /> },
  { label: "Tracking", href: "/customer/tracking", icon: <MapPin size={20} /> },
  { label: "Request Delivery", href: "/customer/request", icon: <ClipboardList size={20} /> },
  { label: "Invoices", href: "/customer/invoices", icon: <FileText size={20} /> },
  { label: "Documents", href: "/customer/documents", icon: <FileText size={20} /> },
  { label: "Notifications", href: "/customer/notifications", icon: <Bell size={20} /> },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
  portalType: "super-admin" | "company-admin" | "customer";
}

export default function DashboardLayout({ children, portalType }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const items = portalType === "super-admin"
    ? superAdminItems
    : portalType === "company-admin"
    ? companyAdminItems
    : customerItems;

  const portalTitle = portalType === "super-admin"
    ? "Super Admin"
    : portalType === "company-admin"
    ? "Company Admin"
    : "Customer Portal";

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r border-gray-200 transition-all duration-300 lg:static",
        collapsed ? "w-[68px]" : "w-64",
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Logo area */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Truck size={18} className="text-white" />
              </div>
              <span className="font-bold text-gray-900 text-sm">Largify Dispatch</span>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mx-auto">
              <Truck size={18} className="text-white" />
            </div>
          )}
          <button onClick={() => setMobileOpen(false)} className="lg:hidden text-gray-500">
            <X size={20} />
          </button>
        </div>

        {/* Portal label */}
        {!collapsed && (
          <div className="px-4 py-3 border-b border-gray-100">
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{portalTitle}</span>
          </div>
        )}

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {items.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                )}
              >
                <span className={cn(isActive ? "text-blue-600" : "text-gray-400")}>{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User + Collapse */}
        <div className="border-t border-gray-200 p-3">
          {!collapsed && user && (
            <div className="flex items-center gap-3 mb-3 px-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-bold">
                {user.displayName?.charAt(0) || "U"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{user.displayName}</p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
            </div>
          )}
          <button
            onClick={signOut}
            className={cn(
              "flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors",
              collapsed && "justify-center"
            )}
          >
            <LogOut size={18} />
            {!collapsed && <span>Sign Out</span>}
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex items-center justify-center w-full mt-2 py-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden text-gray-600">
            <Menu size={24} />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-4">
            <button className="relative text-gray-500 hover:text-gray-700">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">3</span>
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
