"use client";

import React from "react";
import { StatCard, Card, CardContent, CardHeader, Badge } from "@/components/ui";
import { formatCurrency, getStatusColor } from "@/lib/utils";
import { Truck, Package, UserCheck, DollarSign, TrendingUp, MapPin, AlertTriangle, Clock } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from "recharts";

const revenueData = [
  { month: "Oct", revenue: 78500, expenses: 45200 },
  { month: "Nov", revenue: 82300, expenses: 48100 },
  { month: "Dec", revenue: 91200, expenses: 52300 },
  { month: "Jan", revenue: 88700, expenses: 49800 },
  { month: "Feb", revenue: 95400, expenses: 53100 },
  { month: "Mar", revenue: 102800, expenses: 56200 },
];

const loadStatusData = [
  { status: "Delivered", count: 145 },
  { status: "In Transit", count: 32 },
  { status: "Dispatched", count: 18 },
  { status: "Assigned", count: 12 },
  { status: "Pending", count: 8 },
];

const recentLoads = [
  { loadNumber: "LD-8A7B2C", pickup: "Dallas, TX", delivery: "Houston, TX", driver: "Mike Johnson", status: "in_transit", rate: 2850 },
  { loadNumber: "LD-9C3D4E", pickup: "Chicago, IL", delivery: "Detroit, MI", driver: "Sarah Wilson", status: "dispatched", rate: 3200 },
  { loadNumber: "LD-1E5F6G", pickup: "Atlanta, GA", delivery: "Miami, FL", driver: "James Brown", status: "delivered", rate: 4100 },
  { loadNumber: "LD-2H7I8J", pickup: "Denver, CO", delivery: "Phoenix, AZ", driver: "Tom Davis", status: "assigned", rate: 3750 },
  { loadNumber: "LD-3K9L0M", pickup: "Seattle, WA", delivery: "Portland, OR", driver: null, status: "pending", rate: 1850 },
];

const alerts = [
  { type: "warning", title: "Maintenance Due", desc: "Truck #T-104 is due for maintenance in 3 days" },
  { type: "warning", title: "License Expiring", desc: "Driver John Smith's CDL expires in 15 days" },
  { type: "error", title: "Overdue Invoice", desc: "Invoice INV-2849 for ABC Corp is 7 days overdue" },
  { type: "info", title: "New Customer", desc: "Global Supplies Inc. has been added as a customer" },
];

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Operations Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Real-time overview of your trucking operations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Active Loads" value="62" icon={<Package size={24} />} change="8 dispatched today" changeType="positive" />
        <StatCard title="Fleet Status" value="28/35" icon={<Truck size={24} />} change="28 active, 7 maintenance" changeType="neutral" />
        <StatCard title="Available Drivers" value="18" icon={<UserCheck size={24} />} change="4 on leave" changeType="neutral" />
        <StatCard title="Revenue (MTD)" value={formatCurrency(102800)} icon={<DollarSign size={24} />} change="+7.8% vs last month" changeType="positive" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">Revenue vs Expenses</h3>
                <p className="text-sm text-gray-500">Last 6 months financial overview</p>
              </div>
              <TrendingUp size={20} className="text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} name="Revenue" />
                <Bar dataKey="expenses" fill="#e5e7eb" radius={[4, 4, 0, 0]} name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Load Status Overview</h3>
            <p className="text-sm text-gray-500">Current load distribution by status</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={loadStatusData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis dataKey="status" type="category" tick={{ fontSize: 12 }} width={80} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Loads + Alerts */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Recent Loads</h3>
              <a href="/admin/loads" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</a>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {recentLoads.map((load) => (
                <div key={load.loadNumber} className="flex items-center justify-between px-6 py-3">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{load.loadNumber}</p>
                      <p className="text-xs text-gray-500">
                        <MapPin size={12} className="inline" /> {load.pickup} → {load.delivery}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">{formatCurrency(load.rate)}</span>
                    <Badge className={getStatusColor(load.status)}>{load.status.replace("_", " ")}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Alerts & Reminders</h3>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {alerts.map((alert, i) => (
                <div key={i} className="flex gap-3 px-6 py-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    alert.type === "error" ? "bg-red-50 text-red-500" :
                    alert.type === "warning" ? "bg-amber-50 text-amber-500" :
                    "bg-blue-50 text-blue-500"
                  }`}>
                    {alert.type === "error" ? <AlertTriangle size={16} /> :
                     alert.type === "warning" ? <Clock size={16} /> :
                     <Package size={16} />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{alert.title}</p>
                    <p className="text-xs text-gray-500">{alert.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
