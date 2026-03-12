"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, DataTable, PageHeader, StatCard } from "@/components/ui";
import { formatDate, getStatusColor } from "@/lib/utils";
import { Package, Plus, Search, MapPin, Clock, CheckCircle, Truck } from "lucide-react";

const mockShipments = [
  { id: "1", trackingNumber: "TRK-2025-0001", loadNumber: "LD-8A7B2C", customer: "ABC Logistics", origin: "Dallas, TX", destination: "Houston, TX", status: "in_transit", pickupDate: "2025-01-20", estDelivery: "2025-01-20", driver: "Mike Johnson", lastUpdate: "En route - 120mi remaining", updatedAt: "2025-01-20 10:30 AM" },
  { id: "2", trackingNumber: "TRK-2025-0002", loadNumber: "LD-9C3D4E", customer: "Global Freight", origin: "Chicago, IL", destination: "Detroit, MI", status: "picked_up", pickupDate: "2025-01-20", estDelivery: "2025-01-20", driver: "Sarah Wilson", lastUpdate: "Picked up from shipper", updatedAt: "2025-01-20 06:15 AM" },
  { id: "3", trackingNumber: "TRK-2025-0003", loadNumber: "LD-1E5F6G", customer: "Southern Dist.", origin: "Atlanta, GA", destination: "Miami, FL", status: "delivered", pickupDate: "2025-01-19", estDelivery: "2025-01-20", driver: "James Brown", lastUpdate: "Delivered - signed by R. Martinez", updatedAt: "2025-01-20 15:45 PM" },
  { id: "4", trackingNumber: "TRK-2025-0004", loadNumber: "LD-2H7I8J", customer: "West Coast Freight", origin: "Denver, CO", destination: "Phoenix, AZ", status: "in_transit", pickupDate: "2025-01-19", estDelivery: "2025-01-21", driver: "Tom Davis", lastUpdate: "Passed Flagstaff, AZ checkpoint", updatedAt: "2025-01-20 14:20 PM" },
  { id: "5", trackingNumber: "TRK-2025-0005", loadNumber: "LD-3K9L0M", customer: "Pacific Goods", origin: "Seattle, WA", destination: "Portland, OR", status: "delivered", pickupDate: "2025-01-18", estDelivery: "2025-01-20", driver: "Emily Clark", lastUpdate: "Delivered - POD uploaded", updatedAt: "2025-01-20 11:00 AM" },
  { id: "6", trackingNumber: "TRK-2025-0006", loadNumber: "LD-4N1O2P", customer: "MidSouth Supply", origin: "Nashville, TN", destination: "Memphis, TN", status: "pending", pickupDate: "2025-01-21", estDelivery: "2025-01-21", driver: null, lastUpdate: "Awaiting driver assignment", updatedAt: "2025-01-19 16:00 PM" },
  { id: "7", trackingNumber: "TRK-2025-0007", loadNumber: "LD-5Q3R4S", customer: "NE Distribution", origin: "Boston, MA", destination: "New York, NY", status: "dispatched", pickupDate: "2025-01-21", estDelivery: "2025-01-21", driver: "Robert Lee", lastUpdate: "Driver dispatched - ETA pickup 7:00 AM", updatedAt: "2025-01-20 18:30 PM" },
  { id: "8", trackingNumber: "TRK-2025-0008", loadNumber: "LD-7W8X9Y", customer: "Central Moving", origin: "Kansas City, MO", destination: "St. Louis, MO", status: "delayed", pickupDate: "2025-01-20", estDelivery: "2025-01-21", driver: "David Martinez", lastUpdate: "Weather delay - ETA updated", updatedAt: "2025-01-20 09:15 AM" },
];

const columns = [
  { key: "trackingNumber" as const, label: "Tracking #", render: (v: string) => <span className="font-semibold text-blue-600">{v}</span> },
  { key: "loadNumber" as const, label: "Load #" },
  { key: "customer" as const, label: "Customer" },
  { key: "origin" as const, label: "Route", render: (v: string, row: typeof mockShipments[0]) => <div className="text-sm"><p>{v}</p><p className="text-gray-400">→ {row.destination}</p></div> },
  { key: "driver" as const, label: "Driver", render: (v: string | null) => v || <span className="text-gray-400">TBD</span> },
  { key: "estDelivery" as const, label: "Est. Delivery" },
  { key: "lastUpdate" as const, label: "Last Update", render: (v: string, row: typeof mockShipments[0]) => <div><p className="text-sm">{v}</p><p className="text-xs text-gray-400">{row.updatedAt}</p></div> },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={getStatusColor(v)}>{v.replace("_", " ")}</Badge> },
];

export default function ShipmentsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  const filtered = mockShipments.filter((s) => {
    const matchSearch = !search || s.trackingNumber.toLowerCase().includes(search.toLowerCase()) || s.customer.toLowerCase().includes(search.toLowerCase()) || s.loadNumber.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <PageHeader title="Shipment Tracking" description="Track shipments and update delivery status in real-time" action={<Button onClick={() => setShowUpdateModal(true)}>Add Update</Button>} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Shipments" value={mockShipments.length.toString()} icon={<Package size={24} />} />
        <StatCard title="In Transit" value={mockShipments.filter(s => s.status === "in_transit").length.toString()} icon={<Truck size={24} />} change="Currently moving" changeType="positive" />
        <StatCard title="Delivered" value={mockShipments.filter(s => s.status === "delivered").length.toString()} icon={<CheckCircle size={24} />} change="Completed" changeType="positive" />
        <StatCard title="Delayed" value={mockShipments.filter(s => s.status === "delayed").length.toString()} icon={<Clock size={24} />} change="Needs attention" changeType="negative" />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search by tracking #, load #, or customer..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-44">
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="dispatched">Dispatched</option>
              <option value="picked_up">Picked Up</option>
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

      <Modal isOpen={showUpdateModal} onClose={() => setShowUpdateModal(false)} title="Add Shipment Update">
        <div className="space-y-4">
          <Select label="Shipment">
            <option value="">Select shipment...</option>
            {mockShipments.filter(s => s.status !== "delivered").map(s => (
              <option key={s.id} value={s.id}>{s.trackingNumber} — {s.customer}</option>
            ))}
          </Select>
          <Select label="New Status">
            <option value="">Select status...</option>
            <option value="dispatched">Dispatched</option>
            <option value="picked_up">Picked Up</option>
            <option value="in_transit">In Transit</option>
            <option value="delivered">Delivered</option>
            <option value="delayed">Delayed</option>
          </Select>
          <Input label="Location" placeholder="Current location" />
          <Input label="Update Note" placeholder="e.g., En route — 120 mi remaining" />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowUpdateModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowUpdateModal(false)}>Submit Update</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
