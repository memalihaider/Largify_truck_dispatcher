"use client";

import React from "react";
import { Card, CardContent, CardHeader, PageHeader } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const monthlyRevenue = [
  { month: "Apr", revenue: 22800 }, { month: "May", revenue: 25100 }, { month: "Jun", revenue: 27500 },
  { month: "Jul", revenue: 28500 }, { month: "Aug", revenue: 31200 }, { month: "Sep", revenue: 34800 },
  { month: "Oct", revenue: 37200 }, { month: "Nov", revenue: 41500 }, { month: "Dec", revenue: 44200 },
  { month: "Jan", revenue: 47800 }, { month: "Feb", revenue: 51200 }, { month: "Mar", revenue: 54500 },
];

const planDistribution = [
  { name: "Starter", value: 187, color: "#94a3b8" },
  { name: "Professional", value: 215, color: "#6366f1" },
  { name: "Enterprise", value: 65, color: "#2563eb" },
];

const userGrowth = [
  { month: "Apr", users: 1850 }, { month: "May", users: 2050 }, { month: "Jun", users: 2300 },
  { month: "Jul", users: 2520 }, { month: "Aug", users: 2710 }, { month: "Sep", users: 2950 },
  { month: "Oct", users: 3100 }, { month: "Nov", users: 3340 }, { month: "Dec", users: 3510 },
  { month: "Jan", users: 3620 }, { month: "Feb", users: 3750 }, { month: "Mar", users: 3847 },
];

const churnData = [
  { month: "Apr", rate: 4.2 }, { month: "May", rate: 3.8 }, { month: "Jun", rate: 3.5 },
  { month: "Jul", rate: 3.1 }, { month: "Aug", rate: 2.9 }, { month: "Sep", rate: 2.7 },
  { month: "Oct", rate: 2.5 }, { month: "Nov", rate: 2.4 }, { month: "Dec", rate: 2.3 },
  { month: "Jan", rate: 2.2 }, { month: "Feb", rate: 2.1 }, { month: "Mar", rate: 1.9 },
];

export default function AnalyticsPage() {
  return (
    <div>
      <PageHeader title="Platform Analytics" description="Comprehensive analytics and insights for the entire platform" />

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Lifetime Revenue", value: "$436.3K", change: "+42% YoY" },
          { label: "Avg Revenue Per Company", value: "$116.72", change: "+8% vs last quarter" },
          { label: "Churn Rate", value: "1.9%", change: "-0.2% vs last month" },
          { label: "Customer LTV", value: "$2,801", change: "+15% YoY" },
        ].map((kpi) => (
          <Card key={kpi.label} className="p-6">
            <p className="text-sm text-gray-500">{kpi.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
            <p className="text-xs text-emerald-600 mt-1">{kpi.change}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Revenue Trend</h3>
            <p className="text-sm text-gray-500">Monthly recurring revenue (12 months)</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyRevenue}>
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
            <h3 className="font-semibold text-gray-900">Plan Distribution</h3>
            <p className="text-sm text-gray-500">Active subscriptions by plan</p>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-8">
              <ResponsiveContainer width="50%" height={250}>
                <PieChart>
                  <Pie data={planDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" strokeWidth={0}>
                    {planDistribution.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-4">
                {planDistribution.map((plan) => (
                  <div key={plan.name} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: plan.color }} />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{plan.name}</p>
                      <p className="text-xs text-gray-500">{plan.value} companies</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">User Growth</h3>
            <p className="text-sm text-gray-500">Total platform users (12 months)</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Churn Rate</h3>
            <p className="text-sm text-gray-500">Monthly customer churn percentage</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={churnData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(value) => `${value}%`} />
                <Line type="monotone" dataKey="rate" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
