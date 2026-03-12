"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, DataTable, PageHeader, StatCard, Input, Select } from "@/components/ui";
import { getStatusColor } from "@/lib/utils";
import { Package, Search, Truck, CheckCircle, Clock } from "lucide-react";

const mockShipments = [
  { id: "1", trackingNumber: "TRK-2025-0001", origin: "Dallas, TX", destination: "Houston, TX", status: "in_transit", pickupDate: "2025-01-20", estDelivery: "2025-01-20", lastUpdate: "En route — 120mi remaining" },
  { id: "2", trackingNumber: "TRK-2025-0003", origin: "Atlanta, GA", destination: "Miami, FL", status: "delivered", pickupDate: "2025-01-19", estDelivery: "2025-01-20", lastUpdate: "Delivered — signed by R. Martinez" },
  { id: "3", trackingNumber: "TRK-2025-0004", origin: "Denver, CO", destination: "Phoenix, AZ", status: "in_transit", pickupDate: "2025-01-19", estDelivery: "2025-01-21", lastUpdate: "Passed Flagstaff, AZ checkpoint" },
  { id: "4", trackingNumber: "TRK-2025-0005", origin: "Seattle, WA", destination: "Portland, OR", status: "delivered", pickupDate: "2025-01-18", estDelivery: "2025-01-20", lastUpdate: "Delivered — POD uploaded" },
  { id: "5", trackingNumber: "TRK-2025-0006", origin: "Nashville, TN", destination: "Memphis, TN", status: "pending", pickupDate: "2025-01-21", estDelivery: "2025-01-21", lastUpdate: "Awaiting pickup" },
  { id: "6", trackingNumber: "TRK-2025-0008", origin: "Kansas City, MO", destination: "St. Louis, MO", status: "delayed", pickupDate: "2025-01-20", estDelivery: "2025-01-21", lastUpdate: "Weather delay" },
  { id: "7", trackingNumber: "TRK-2025-0010", origin: "Boston, MA", destination: "Philadelphia, PA", status: "delivered", pickupDate: "2025-01-16", estDelivery: "2025-01-17", lastUpdate: "Delivered on time" },
  { id: "8", trackingNumber: "TRK-2025-0012", origin: "Chicago, IL", destination: "Indianapolis, IN", status: "delivered", pickupDate: "2025-01-14", estDelivery: "2025-01-15", lastUpdate: "Delivered — early" },
];

const columns = [
  { key: "trackingNumber" as const, label: "Tracking #", render: (v: string) => <span className="font-semibold text-blue-600">{v}</span> },
  { key: "origin" as const, label: "From" },
  { key: "destination" as const, label: "To" },
  { key: "pickupDate" as const, label: "Pickup" },
  { key: "estDelivery" as const, label: "Est. Delivery" },
  { key: "lastUpdate" as const, label: "Last Update" },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={getStatusColor(v)}>{v.replace("_", " ")}</Badge> },
];

export default function CustomerShipmentsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = mockShipments.filter((s) => {
    const matchSearch = !search || s.trackingNumber.toLowerCase().includes(search.toLowerCase()) || s.origin.toLowerCase().includes(search.toLowerCase()) || s.destination.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <PageHeader title="My Shipments" description="Track and monitor all your shipments" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Shipments" value={mockShipments.length.toString()} icon={<Package size={24} />} />
        <StatCard title="In Transit" value={mockShipments.filter(s => s.status === "in_transit").length.toString()} icon={<Truck size={24} />} changeType="positive" />
        <StatCard title="Delivered" value={mockShipments.filter(s => s.status === "delivered").length.toString()} icon={<CheckCircle size={24} />} changeType="positive" />
        <StatCard title="Pending / Delayed" value={mockShipments.filter(s => ["pending", "delayed"].includes(s.status)).length.toString()} icon={<Clock size={24} />} changeType="neutral" />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search shipments..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-44">
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_transit">In Transit</option>
              <option value="delivered">Delivered</option>
              <option value="delayed">Delayed</option>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>
    </div>
  );
}
