"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, DataTable, PageHeader, StatCard } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import { DollarSign, Plus, Search, Download, CheckCircle, Clock, Users } from "lucide-react";

const mockSettlements = [
  { id: "1", period: "Jan 13 – Jan 19, 2025", driver: "Mike Johnson", loads: 6, miles: 2840, grossPay: 1647.20, deductions: 245.00, fuelAdvance: 485.50, netPay: 916.70, status: "paid", paidDate: "2025-01-22" },
  { id: "2", period: "Jan 13 – Jan 19, 2025", driver: "Sarah Wilson", loads: 5, miles: 3120, grossPay: 1934.40, deductions: 195.00, fuelAdvance: 520.75, netPay: 1218.65, status: "paid", paidDate: "2025-01-22" },
  { id: "3", period: "Jan 13 – Jan 19, 2025", driver: "Emily Clark", loads: 4, miles: 1890, grossPay: 1039.50, deductions: 150.00, fuelAdvance: 0, netPay: 889.50, status: "paid", paidDate: "2025-01-22" },
  { id: "4", period: "Jan 13 – Jan 19, 2025", driver: "Tom Davis", loads: 5, miles: 2650, grossPay: 2394.00, deductions: 320.00, fuelAdvance: 498.25, netPay: 1575.75, status: "paid", paidDate: "2025-01-22" },
  { id: "5", period: "Jan 20 – Jan 26, 2025", driver: "Mike Johnson", loads: 4, miles: 1920, grossPay: 1113.60, deductions: 245.00, fuelAdvance: 512.30, netPay: 356.30, status: "pending", paidDate: null },
  { id: "6", period: "Jan 20 – Jan 26, 2025", driver: "Sarah Wilson", loads: 3, miles: 2100, grossPay: 1302.00, deductions: 195.00, fuelAdvance: 0, netPay: 1107.00, status: "pending", paidDate: null },
  { id: "7", period: "Jan 20 – Jan 26, 2025", driver: "Robert Lee", loads: 2, miles: 1540, grossPay: 1848.00, deductions: 180.00, fuelAdvance: 0, netPay: 1668.00, status: "pending", paidDate: null },
  { id: "8", period: "Jan 20 – Jan 26, 2025", driver: "Emily Clark", loads: 3, miles: 1650, grossPay: 907.50, deductions: 150.00, fuelAdvance: 0, netPay: 757.50, status: "draft", paidDate: null },
];

const columns = [
  { key: "period" as const, label: "Pay Period" },
  {
    key: "driver" as const, label: "Driver", render: (v: string) => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-semibold text-blue-700">
          {v.split(" ").map(n => n[0]).join("")}
        </div>
        <span className="font-medium">{v}</span>
      </div>
    ),
  },
  { key: "loads" as const, label: "Loads", render: (v: number) => v.toString() },
  { key: "miles" as const, label: "Miles", render: (v: number) => v.toLocaleString() },
  { key: "grossPay" as const, label: "Gross Pay", render: (v: number) => formatCurrency(v) },
  { key: "deductions" as const, label: "Deductions", render: (v: number) => <span className="text-red-600">-{formatCurrency(v)}</span> },
  { key: "fuelAdvance" as const, label: "Fuel Adv.", render: (v: number) => v > 0 ? <span className="text-red-600">-{formatCurrency(v)}</span> : "—" },
  { key: "netPay" as const, label: "Net Pay", render: (v: number) => <span className="font-bold text-emerald-600">{formatCurrency(v)}</span> },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={v === "paid" ? "bg-emerald-100 text-emerald-700" : v === "pending" ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-600"}>{v}</Badge> },
];

export default function SettlementsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filtered = mockSettlements.filter((s) => {
    const matchSearch = !search || s.driver.toLowerCase().includes(search.toLowerCase()) || s.period.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPaid = mockSettlements.filter(s => s.status === "paid").reduce((sum, s) => sum + s.netPay, 0);
  const totalPending = mockSettlements.filter(s => s.status === "pending").reduce((sum, s) => sum + s.netPay, 0);

  return (
    <div>
      <PageHeader title="Driver Settlements" description="Process and manage driver pay settlements" action={<Button onClick={() => setShowCreateModal(true)}><Plus size={16} className="mr-1" /> Create Settlement</Button>} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Settled" value={formatCurrency(totalPaid)} icon={<CheckCircle size={24} />} change="This month" changeType="positive" />
        <StatCard title="Pending Payout" value={formatCurrency(totalPending)} icon={<Clock size={24} />} change={`${mockSettlements.filter(s => s.status === "pending").length} settlements`} changeType="neutral" />
        <StatCard title="Drivers Paid" value={new Set(mockSettlements.filter(s => s.status === "paid").map(s => s.driver)).size.toString()} icon={<Users size={24} />} />
        <StatCard title="Avg Net Pay" value={formatCurrency(mockSettlements.reduce((s, i) => s + i.netPay, 0) / mockSettlements.length)} icon={<DollarSign size={24} />} />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search settlements..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-44">
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
            </Select>
            <Button variant="outline" size="sm"><Download size={16} className="mr-1" /> Export</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>

      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create Settlement">
        <div className="space-y-4">
          <Select label="Driver">
            <option value="">Select driver...</option>
            <option>Mike Johnson</option><option>Sarah Wilson</option><option>Emily Clark</option>
            <option>Tom Davis</option><option>James Brown</option><option>Robert Lee</option>
          </Select>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Period Start" type="date" />
            <Input label="Period End" type="date" />
          </div>
          <div className="border border-gray-200 rounded-lg p-4 space-y-3">
            <h4 className="text-sm font-semibold text-gray-700">Pay Calculation</h4>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Gross Pay ($)" type="number" placeholder="0.00" />
              <Input label="Deductions ($)" type="number" placeholder="0.00" />
              <Input label="Fuel Advance ($)" type="number" placeholder="0.00" />
              <Input label="Bonus ($)" type="number" placeholder="0.00" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowCreateModal(false)}>Save Draft</Button>
            <Button className="flex-1" onClick={() => setShowCreateModal(false)}>Create & Send</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
