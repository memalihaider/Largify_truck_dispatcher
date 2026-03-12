"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, Textarea, DataTable, PageHeader, StatCard } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import { Wrench, Plus, Search, AlertTriangle, CheckCircle, Clock, Truck } from "lucide-react";

const mockMaintenance = [
  { id: "1", date: "2025-01-19", truck: "T-112", type: "Preventive", description: "Oil change & filter replacement", vendor: "Fleet Service Center", cost: 890.00, mileage: 245100, status: "completed", nextDue: "2025-04-19" },
  { id: "2", date: "2025-01-17", truck: "T-115", type: "Repair", description: "Tire replacement — front right", vendor: "Discount Tire", cost: 650.00, mileage: 167800, status: "in_progress", nextDue: null },
  { id: "3", date: "2025-01-15", truck: "T-105", type: "Repair", description: "Brake pad replacement — both axles", vendor: "Big Rig Brakes Co.", cost: 1200.00, mileage: 198200, status: "completed", nextDue: null },
  { id: "4", date: "2025-01-10", truck: "T-101", type: "Preventive", description: "Full inspection & fluid top-off", vendor: "Fleet Service Center", cost: 450.00, mileage: 123100, status: "completed", nextDue: "2025-04-10" },
  { id: "5", date: "2025-01-08", truck: "T-108", type: "Preventive", description: "Transmission service & adjustment", vendor: "Volvo Dealer Service", cost: 1850.00, mileage: 55200, status: "completed", nextDue: "2025-07-08" },
  { id: "6", date: "2025-02-15", truck: "T-101", type: "Scheduled", description: "DOT inspection due", vendor: "TBD", cost: 0, mileage: 0, status: "scheduled", nextDue: "2025-02-15" },
  { id: "7", date: "2025-02-28", truck: "T-115", type: "Scheduled", description: "Oil change (10,000 mi interval)", vendor: "TBD", cost: 0, mileage: 0, status: "scheduled", nextDue: "2025-02-28" },
  { id: "8", date: "2025-03-01", truck: "T-103", type: "Scheduled", description: "Annual safety inspection", vendor: "State Inspection Station", cost: 0, mileage: 0, status: "scheduled", nextDue: "2025-03-01" },
];

const typeColors: Record<string, string> = {
  Preventive: "bg-blue-100 text-blue-700",
  Repair: "bg-red-100 text-red-700",
  Scheduled: "bg-purple-100 text-purple-700",
};

const statusColors: Record<string, string> = {
  completed: "bg-emerald-100 text-emerald-700",
  in_progress: "bg-amber-100 text-amber-700",
  scheduled: "bg-blue-100 text-blue-700",
};

const columns = [
  { key: "date" as const, label: "Date" },
  { key: "truck" as const, label: "Truck", render: (v: string) => <span className="font-semibold">{v}</span> },
  { key: "type" as const, label: "Type", render: (v: string) => <Badge className={typeColors[v] || "bg-gray-100 text-gray-600"}>{v}</Badge> },
  { key: "description" as const, label: "Description" },
  { key: "vendor" as const, label: "Vendor" },
  { key: "cost" as const, label: "Cost", render: (v: number) => v > 0 ? <span className="font-semibold">{formatCurrency(v)}</span> : <span className="text-gray-400">TBD</span> },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={statusColors[v] || "bg-gray-100 text-gray-600"}>{v.replace("_", " ")}</Badge> },
];

export default function MaintenancePage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = mockMaintenance.filter((m) => {
    const matchSearch = !search || m.truck.toLowerCase().includes(search.toLowerCase()) || m.description.toLowerCase().includes(search.toLowerCase()) || m.vendor.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || m.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalCost = mockMaintenance.filter(m => m.cost > 0).reduce((s, m) => s + m.cost, 0);
  const upcomingCount = mockMaintenance.filter(m => m.status === "scheduled").length;

  return (
    <div>
      <PageHeader title="Maintenance Management" description="Track vehicle maintenance, repairs, and service schedules" action={<Button onClick={() => setShowAddModal(true)}><Plus size={16} className="mr-1" /> Schedule Service</Button>} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Cost" value={formatCurrency(totalCost)} icon={<Wrench size={24} />} change="This month" changeType="neutral" />
        <StatCard title="Completed" value={mockMaintenance.filter(m => m.status === "completed").length.toString()} icon={<CheckCircle size={24} />} change="Services done" changeType="positive" />
        <StatCard title="In Progress" value={mockMaintenance.filter(m => m.status === "in_progress").length.toString()} icon={<Clock size={24} />} change="Currently in shop" changeType="neutral" />
        <StatCard title="Upcoming" value={upcomingCount.toString()} icon={<AlertTriangle size={24} />} change="Services scheduled" changeType="negative" />
      </div>

      {/* Upcoming Alerts */}
      {upcomingCount > 0 && (
        <Card className="mb-6 border-amber-200 bg-amber-50/50">
          <CardHeader>
            <h3 className="font-semibold text-amber-800 flex items-center gap-2"><AlertTriangle size={18} /> Upcoming Maintenance</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockMaintenance.filter(m => m.status === "scheduled").map((m) => (
                <div key={m.id} className="flex items-center justify-between py-2 px-3 bg-white rounded-lg border border-amber-100">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{m.truck} — {m.description}</p>
                    <p className="text-xs text-gray-500">Due: {m.nextDue}</p>
                  </div>
                  <Button size="sm" variant="outline">Schedule</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search maintenance records..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-44">
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="in_progress">In Progress</option>
              <option value="scheduled">Scheduled</option>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Schedule Maintenance">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Select label="Truck">
              <option value="">Select truck...</option>
              <option>T-101</option><option>T-103</option><option>T-105</option>
              <option>T-108</option><option>T-112</option><option>T-115</option>
            </Select>
            <Select label="Type">
              <option value="">Select type...</option>
              <option value="preventive">Preventive</option>
              <option value="repair">Repair</option>
              <option value="scheduled">Scheduled</option>
            </Select>
            <Input label="Date" type="date" />
            <Input label="Vendor" placeholder="Service provider name" />
          </div>
          <Textarea label="Description" placeholder="Describe the service needed..." />
          <Input label="Estimated Cost ($)" type="number" placeholder="0.00" />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddModal(false)}>Schedule</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
