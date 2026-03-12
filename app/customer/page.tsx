"use client";

import React from "react";
import { StatCard, Card, CardContent, CardHeader, Badge } from "@/components/ui";
import { formatCurrency, getStatusColor } from "@/lib/utils";
import { Package, Truck, FileText, DollarSign, MapPin, Clock } from "lucide-react";

const recentShipments = [
  { trackingNumber: "TRK-2025-0001", origin: "Dallas, TX", destination: "Houston, TX", status: "in_transit", eta: "Jan 20, 2PM", lastUpdate: "En route — 120mi remaining" },
  { trackingNumber: "TRK-2025-0003", origin: "Atlanta, GA", destination: "Miami, FL", status: "delivered", eta: "Jan 20", lastUpdate: "Delivered — signed by R. Martinez" },
  { trackingNumber: "TRK-2025-0006", origin: "Nashville, TN", destination: "Memphis, TN", status: "pending", eta: "Jan 21", lastUpdate: "Awaiting pickup" },
  { trackingNumber: "TRK-2025-0008", origin: "Kansas City, MO", destination: "St. Louis, MO", status: "delayed", eta: "Jan 21 (delayed)", lastUpdate: "Weather delay — updated ETA" },
];

const recentInvoices = [
  { number: "INV-2025-0048", amount: 3078, status: "paid", date: "Jan 15, 2025" },
  { number: "INV-2025-0051", amount: 4050, status: "overdue", date: "Dec 15, 2024" },
  { number: "INV-2025-0052", amount: 1998, status: "sent", date: "Jan 20, 2025" },
];

export default function CustomerDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, John</h1>
        <p className="text-sm text-gray-500 mt-1">Here&apos;s what&apos;s happening with your shipments</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Active Shipments" value="3" icon={<Package size={24} />} change="2 in transit" changeType="positive" />
        <StatCard title="Delivered (MTD)" value="12" icon={<Truck size={24} />} change="This month" changeType="positive" />
        <StatCard title="Pending Invoices" value="2" icon={<FileText size={24} />} change={formatCurrency(6048)} changeType="neutral" />
        <StatCard title="Total Spent (MTD)" value={formatCurrency(18250)} icon={<DollarSign size={24} />} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Shipments */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Active Shipments</h3>
              <a href="/customer/shipments" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</a>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {recentShipments.map((s) => (
                <div key={s.trackingNumber} className="px-6 py-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-blue-600">{s.trackingNumber}</span>
                    <Badge className={getStatusColor(s.status)}>{s.status.replace("_", " ")}</Badge>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                    <MapPin size={13} className="text-emerald-500" />
                    <span>{s.origin}</span>
                    <span className="text-gray-400 mx-1">→</span>
                    <MapPin size={13} className="text-red-500" />
                    <span>{s.destination}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{s.lastUpdate}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> ETA: {s.eta}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Invoices */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Recent Invoices</h3>
              <a href="/customer/invoices" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</a>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {recentInvoices.map((inv) => (
                <div key={inv.number} className="flex items-center justify-between px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{inv.number}</p>
                    <p className="text-xs text-gray-500">{inv.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{formatCurrency(inv.amount)}</p>
                    <Badge className={inv.status === "paid" ? "bg-emerald-100 text-emerald-700" : inv.status === "overdue" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}>
                      {inv.status}
                    </Badge>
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
