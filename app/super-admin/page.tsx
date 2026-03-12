"use client";

import React from "react";
import { StatCard, Card, CardContent, CardHeader, Badge } from "@/components/ui";
import { formatCurrency, getStatusColor } from "@/lib/utils";
import { Building2, CreditCard, Key, Users, DollarSign, BarChart3, TrendingUp, AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const revenueData = [
  { month: "Jul", revenue: 28500 },
  { month: "Aug", revenue: 31200 },
  { month: "Sep", revenue: 34800 },
  { month: "Oct", revenue: 37200 },
  { month: "Nov", revenue: 41500 },
  { month: "Dec", revenue: 44200 },
  { month: "Jan", revenue: 47800 },
  { month: "Feb", revenue: 51200 },
  { month: "Mar", revenue: 54500 },
];

const companyGrowthData = [
  { month: "Jul", companies: 312 },
  { month: "Aug", companies: 328 },
  { month: "Sep", companies: 351 },
  { month: "Oct", companies: 378 },
  { month: "Nov", companies: 402 },
  { month: "Dec", companies: 431 },
  { month: "Jan", companies: 458 },
  { month: "Feb", companies: 489 },
  { month: "Mar", companies: 512 },
];

const recentCompanies = [
  { name: "Swift Logistics Inc.", plan: "enterprise", status: "active", date: "Mar 10, 2026" },
  { name: "Roadway Express", plan: "professional", status: "active", date: "Mar 8, 2026" },
  { name: "Pacific Freight", plan: "starter", status: "trial", date: "Mar 7, 2026" },
  { name: "Mountain Trucking", plan: "professional", status: "active", date: "Mar 5, 2026" },
  { name: "Delta Haulers", plan: "starter", status: "suspended", date: "Mar 3, 2026" },
];

const recentTickets = [
  { subject: "Cannot generate invoices", company: "Express Freight", priority: "high", status: "open" },
  { subject: "GPS tracking not updating", company: "Roadway Express", priority: "medium", status: "in_progress" },
  { subject: "Need to increase truck limit", company: "Pacific Freight", priority: "low", status: "open" },
];

export default function SuperAdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Platform Overview</h1>
        <p className="text-sm text-gray-500 mt-1">Monitor and manage the entire SaaS platform</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Companies" value="512" icon={<Building2 size={24} />} change="+23 this month" changeType="positive" />
        <StatCard title="Active Subscriptions" value="467" icon={<CreditCard size={24} />} change="91.2% active rate" changeType="positive" />
        <StatCard title="Monthly Revenue" value={formatCurrency(54500)} icon={<DollarSign size={24} />} change="+6.4% vs last month" changeType="positive" />
        <StatCard title="Active Licenses" value="489" icon={<Key size={24} />} change="23 pending activation" changeType="neutral" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">Monthly Revenue</h3>
                <p className="text-sm text-gray-500">Revenue trend over the past 9 months</p>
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
                <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">Company Growth</h3>
                <p className="text-sm text-gray-500">Total registered companies over time</p>
              </div>
              <BarChart3 size={20} className="text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={companyGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="companies" stroke="#2563eb" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Recent Companies</h3>
              <a href="/super-admin/companies" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</a>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {recentCompanies.map((c) => (
                <div key={c.name} className="flex items-center justify-between px-6 py-3">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{c.name}</p>
                    <p className="text-xs text-gray-500">{c.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-gray-100 text-gray-700 capitalize">{c.plan}</Badge>
                    <Badge className={getStatusColor(c.status)}>{c.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Support Tickets</h3>
              <a href="/super-admin/tickets" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</a>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {recentTickets.map((t) => (
                <div key={t.subject} className="flex items-center justify-between px-6 py-3">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{t.subject}</p>
                    <p className="text-xs text-gray-500">{t.company}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={t.priority === "high" ? "bg-red-100 text-red-700" : t.priority === "medium" ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-700"}>
                      {t.priority}
                    </Badge>
                    <Badge className={getStatusColor(t.status)}>{t.status.replace("_", " ")}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-violet-50 rounded-lg flex items-center justify-center text-violet-600">
              <Users size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Users</p>
              <p className="text-lg font-bold text-gray-900">3,847</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
              <DollarSign size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Annual Revenue</p>
              <p className="text-lg font-bold text-gray-900">$498K</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600">
              <AlertCircle size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Open Tickets</p>
              <p className="text-lg font-bold text-gray-900">12</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
              <Key size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Trial Accounts</p>
              <p className="text-lg font-bold text-gray-900">45</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
