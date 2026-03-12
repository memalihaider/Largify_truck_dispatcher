"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, StatCard, Tabs, Button } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import { DollarSign, TrendingUp, Truck, Package, Users, Fuel, Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, type PieLabelRenderProps } from "recharts";

const monthlyRevenue = [
  { month: "Aug", revenue: 68200, expenses: 41500, profit: 26700 },
  { month: "Sep", revenue: 72400, expenses: 43200, profit: 29200 },
  { month: "Oct", revenue: 78500, expenses: 45200, profit: 33300 },
  { month: "Nov", revenue: 82300, expenses: 48100, profit: 34200 },
  { month: "Dec", revenue: 91200, expenses: 52300, profit: 38900 },
  { month: "Jan", revenue: 102800, expenses: 56200, profit: 46600 },
];

const loadsByEquipment = [
  { name: "Dry Van", value: 145, color: "#2563eb" },
  { name: "Reefer", value: 48, color: "#7c3aed" },
  { name: "Flatbed", value: 35, color: "#f59e0b" },
  { name: "Step Deck", value: 12, color: "#10b981" },
];

const driverPerformance = [
  { driver: "Mike J.", loads: 142, miles: 48500, revenue: 68400, rating: 4.8 },
  { driver: "Sarah W.", loads: 118, miles: 62300, revenue: 72100, rating: 4.9 },
  { driver: "Emily C.", loads: 95, miles: 35200, revenue: 42800, rating: 4.7 },
  { driver: "Tom D.", loads: 167, miles: 71400, revenue: 89200, rating: 4.6 },
  { driver: "James B.", loads: 203, miles: 89600, revenue: 112500, rating: 4.5 },
  { driver: "Robert L.", loads: 78, miles: 28900, revenue: 35800, rating: 4.8 },
];

const customerRevenue = [
  { customer: "ABC Logistics", revenue: 148500 },
  { customer: "Southern Dist.", revenue: 243000 },
  { customer: "Desert Transp.", revenue: 165200 },
  { customer: "Global Freight", revenue: 112000 },
  { customer: "West Coast Fr.", revenue: 95600 },
];

const fuelEfficiency = [
  { month: "Aug", avgMpg: 6.4, cost: 18200 },
  { month: "Sep", avgMpg: 6.5, cost: 19100 },
  { month: "Oct", avgMpg: 6.6, cost: 18800 },
  { month: "Nov", avgMpg: 6.5, cost: 20400 },
  { month: "Dec", avgMpg: 6.7, cost: 21200 },
  { month: "Jan", avgMpg: 6.8, cost: 19500 },
];

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState("financial");

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Comprehensive insights into your operations</p>
        </div>
        <Button variant="outline"><Download size={16} className="mr-1" /> Export Report</Button>
      </div>

      <Tabs
        tabs={[
          { id: "financial", label: "Financial" },
          { id: "operations", label: "Operations" },
          { id: "drivers", label: "Drivers" },
          { id: "fleet", label: "Fleet" },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="mt-6">
        {activeTab === "financial" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Revenue" value={formatCurrency(495400)} icon={<DollarSign size={24} />} change="+12.7% vs last period" changeType="positive" />
              <StatCard title="Total Expenses" value={formatCurrency(286500)} icon={<TrendingUp size={24} />} change="+8.2% vs last period" changeType="negative" />
              <StatCard title="Net Profit" value={formatCurrency(208900)} icon={<DollarSign size={24} />} change="+19.5% margin" changeType="positive" />
              <StatCard title="Avg Revenue/Load" value={formatCurrency(2750)} icon={<Package size={24} />} />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">Revenue vs Expenses vs Profit</h3>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyRevenue}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                      <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} name="Revenue" />
                      <Bar dataKey="expenses" fill="#e5e7eb" radius={[4, 4, 0, 0]} name="Expenses" />
                      <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} name="Profit" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">Top Customers by Revenue</h3>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={customerRevenue} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis type="number" tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                      <YAxis dataKey="customer" type="category" tick={{ fontSize: 11 }} width={100} />
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                      <Bar dataKey="revenue" fill="#7c3aed" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "operations" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Loads" value="240" icon={<Package size={24} />} change="Last 6 months" changeType="neutral" />
              <StatCard title="On-Time Delivery" value="94.2%" icon={<TrendingUp size={24} />} change="+2.1% improvement" changeType="positive" />
              <StatCard title="Avg Miles/Load" value="389" icon={<Truck size={24} />} />
              <StatCard title="Utilization Rate" value="87.5%" icon={<Truck size={24} />} change="Fleet efficiency" changeType="positive" />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">Loads by Equipment Type</h3>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center">
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie data={loadsByEquipment} cx="50%" cy="50%" innerRadius={60} outerRadius={110} paddingAngle={4} dataKey="value" label={(props: PieLabelRenderProps) => `${props.name ?? ''} ${(((props.percent ?? 0)) * 100).toFixed(0)}%`}>
                          {loadsByEquipment.map((entry) => (<Cell key={entry.name} fill={entry.color} />))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">Monthly Load Trend</h3>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={monthlyRevenue.map((m, i) => ({ ...m, loads: 30 + i * 5 }))}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Area type="monotone" dataKey="loads" stroke="#2563eb" fill="#2563eb" fillOpacity={0.1} name="Loads" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "drivers" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Drivers" value="8" icon={<Users size={24} />} />
              <StatCard title="Avg Loads/Driver" value="134" icon={<Package size={24} />} />
              <StatCard title="Avg Rating" value="4.7" icon={<TrendingUp size={24} />} changeType="positive" />
              <StatCard title="Total Driver Miles" value="335,900" icon={<Truck size={24} />} />
            </div>

            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Driver Performance Comparison</h3>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={driverPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="driver" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip formatter={(value, name) => name === "Revenue Generated" ? formatCurrency(Number(value)) : value} />
                    <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} name="Revenue Generated" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Driver Scorecards</h3>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {driverPerformance.map((d) => (
                    <div key={d.driver} className="p-4 border border-gray-200 rounded-xl">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-sm font-bold text-blue-700">
                          {d.driver.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{d.driver}</p>
                          <p className="text-xs text-gray-500">Rating: {d.rating}/5</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div><span className="text-gray-500">Loads:</span> <span className="font-medium">{d.loads}</span></div>
                        <div><span className="text-gray-500">Miles:</span> <span className="font-medium">{d.miles.toLocaleString()}</span></div>
                        <div className="col-span-2"><span className="text-gray-500">Revenue:</span> <span className="font-semibold text-emerald-600">{formatCurrency(d.revenue)}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "fleet" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Fleet Size" value="7 trucks" icon={<Truck size={24} />} />
              <StatCard title="Avg MPG" value="6.8" icon={<Fuel size={24} />} change="Fleet average" changeType="positive" />
              <StatCard title="Fuel Cost (MTD)" value={formatCurrency(19500)} icon={<DollarSign size={24} />} />
              <StatCard title="Maintenance Cost" value={formatCurrency(5040)} icon={<DollarSign size={24} />} change="This month" changeType="neutral" />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">Fuel Efficiency Trend</h3>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={fuelEfficiency}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} domain={[6, 7.2]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="avgMpg" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Avg MPG" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">Monthly Fuel Cost</h3>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={fuelEfficiency}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                      <Bar dataKey="cost" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Fuel Cost" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
