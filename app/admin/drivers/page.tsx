"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, DataTable, PageHeader, StatCard } from "@/components/ui";
import { formatCurrency, getStatusColor } from "@/lib/utils";
import { UserCheck, Plus, Search, Phone, Mail, Star, DollarSign } from "lucide-react";

const mockDrivers = [
  { id: "1", name: "Mike Johnson", email: "mike@email.com", phone: "(555) 123-4567", cdlNumber: "TX-CDL-78901", cdlExpiry: "2026-08-15", status: "active", truck: "T-101", loads: 142, totalMiles: 48500, rating: 4.8, payRate: "Per Mile", payAmount: 0.58 },
  { id: "2", name: "Sarah Wilson", email: "sarah@email.com", phone: "(555) 345-6789", cdlNumber: "GA-CDL-45678", cdlExpiry: "2025-11-20", status: "active", truck: "T-105", loads: 118, totalMiles: 62300, rating: 4.9, payRate: "Per Mile", payAmount: 0.62 },
  { id: "3", name: "Emily Clark", email: "emily@email.com", phone: "(555) 234-5678", cdlNumber: "IL-CDL-23456", cdlExpiry: "2026-03-10", status: "active", truck: "T-103", loads: 95, totalMiles: 35200, rating: 4.7, payRate: "Per Mile", payAmount: 0.55 },
  { id: "4", name: "Tom Davis", email: "tom@email.com", phone: "(555) 456-7890", cdlNumber: "CO-CDL-67890", cdlExpiry: "2025-06-30", status: "active", truck: "T-108", loads: 167, totalMiles: 71400, rating: 4.6, payRate: "Percentage", payAmount: 28 },
  { id: "5", name: "James Brown", email: "james@email.com", phone: "(555) 567-8901", cdlNumber: "WA-CDL-12345", cdlExpiry: "2026-01-15", status: "on_leave", truck: "T-112", loads: 203, totalMiles: 89600, rating: 4.5, payRate: "Per Mile", payAmount: 0.60 },
  { id: "6", name: "Robert Lee", email: "robert@email.com", phone: "(555) 678-9012", cdlNumber: "CA-CDL-34567", cdlExpiry: "2025-09-25", status: "active", truck: "T-115", loads: 78, totalMiles: 28900, rating: 4.8, payRate: "Flat Rate", payAmount: 1200 },
  { id: "7", name: "John Smith", email: "john@email.com", phone: "(555) 789-0123", cdlNumber: "FL-CDL-89012", cdlExpiry: "2025-02-10", status: "inactive", truck: null, loads: 234, totalMiles: 102300, rating: 4.3, payRate: "Per Mile", payAmount: 0.52 },
  { id: "8", name: "David Martinez", email: "david@email.com", phone: "(555) 890-1234", cdlNumber: "TN-CDL-56789", cdlExpiry: "2026-07-20", status: "active", truck: null, loads: 45, totalMiles: 15600, rating: 4.9, payRate: "Per Mile", payAmount: 0.56 },
];

const columns = [
  {
    key: "name" as const, label: "Driver", render: (v: string, row: typeof mockDrivers[0]) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-sm font-semibold text-blue-700">
          {v.split(" ").map(n => n[0]).join("")}
        </div>
        <div>
          <p className="font-medium text-gray-900">{v}</p>
          <p className="text-xs text-gray-500">{row.email}</p>
        </div>
      </div>
    ),
  },
  { key: "phone" as const, label: "Phone" },
  { key: "cdlNumber" as const, label: "CDL #" },
  { key: "truck" as const, label: "Truck", render: (v: string | null) => v || <span className="text-gray-400">Unassigned</span> },
  { key: "loads" as const, label: "Loads", render: (v: number) => v.toString() },
  { key: "totalMiles" as const, label: "Total Miles", render: (v: number) => `${v.toLocaleString()} mi` },
  { key: "rating" as const, label: "Rating", render: (v: number) => <div className="flex items-center gap-1"><Star size={14} className="text-amber-400 fill-amber-400" /><span className="font-medium">{v}</span></div> },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={getStatusColor(v)}>{v.replace("_", " ")}</Badge> },
];

export default function DriversPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = mockDrivers.filter((d) => {
    const matchSearch = !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.cdlNumber.toLowerCase().includes(search.toLowerCase()) || d.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || d.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <PageHeader title="Driver Management" description="Manage drivers, licenses, and performance tracking" action={<Button onClick={() => setShowAddModal(true)}><Plus size={16} className="mr-1" /> Add Driver</Button>} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Drivers" value={mockDrivers.length.toString()} icon={<UserCheck size={24} />} />
        <StatCard title="Active" value={mockDrivers.filter(d => d.status === "active").length.toString()} icon={<UserCheck size={24} />} change="On duty" changeType="positive" />
        <StatCard title="Avg Rating" value="4.7" icon={<Star size={24} />} change="Across all drivers" changeType="positive" />
        <StatCard title="Total Miles" value={mockDrivers.reduce((s, d) => s + d.totalMiles, 0).toLocaleString()} icon={<DollarSign size={24} />} />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search drivers..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-44">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="on_leave">On Leave</option>
              <option value="inactive">Inactive</option>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Driver">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Full Name" placeholder="Full name" />
            <Input label="Email" type="email" placeholder="email@example.com" />
            <Input label="Phone" placeholder="(555) 000-0000" />
            <Input label="CDL Number" placeholder="CDL number" />
            <Input label="CDL Expiry" type="date" />
            <Select label="CDL Class"><option value="">Select...</option><option>Class A</option><option>Class B</option></Select>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Pay Information</h4>
            <div className="grid grid-cols-2 gap-4">
              <Select label="Pay Type"><option value="">Select...</option><option>Per Mile</option><option>Percentage</option><option>Flat Rate</option></Select>
              <Input label="Rate" type="number" placeholder="0.00" />
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Emergency Contact</h4>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Name" placeholder="Contact name" />
              <Input label="Phone" placeholder="(555) 000-0000" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddModal(false)}>Add Driver</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
