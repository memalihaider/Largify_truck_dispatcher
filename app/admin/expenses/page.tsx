"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, Textarea, DataTable, PageHeader, StatCard } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import { Receipt, Plus, Search, DollarSign, Fuel, Wrench, FileText, Download } from "lucide-react";

const mockExpenses = [
  { id: "1", date: "2025-01-20", category: "Fuel", description: "Fuel stop — Pilot, Dallas TX", truck: "T-101", driver: "Mike Johnson", amount: 485.50, receipt: true, status: "approved" },
  { id: "2", date: "2025-01-19", category: "Maintenance", description: "Oil change & filter replacement", truck: "T-112", driver: "James Brown", amount: 890.00, receipt: true, status: "approved" },
  { id: "3", date: "2025-01-19", category: "Fuel", description: "Fuel stop — Love's, Atlanta GA", truck: "T-105", driver: "Sarah Wilson", amount: 520.75, receipt: true, status: "approved" },
  { id: "4", date: "2025-01-18", category: "Tolls", description: "I-90 Toll Road — Ohio", truck: "T-103", driver: "Emily Clark", amount: 42.80, receipt: false, status: "pending" },
  { id: "5", date: "2025-01-18", category: "Fuel", description: "Fuel stop — TA, Denver CO", truck: "T-108", driver: "Tom Davis", amount: 498.25, receipt: true, status: "approved" },
  { id: "6", date: "2025-01-17", category: "Maintenance", description: "Tire replacement — front right", truck: "T-115", driver: "Robert Lee", amount: 650.00, receipt: true, status: "pending" },
  { id: "7", date: "2025-01-17", category: "Insurance", description: "Monthly fleet insurance premium", truck: null, driver: null, amount: 4500.00, receipt: true, status: "approved" },
  { id: "8", date: "2025-01-16", category: "Office", description: "Office supplies & software subscription", truck: null, driver: null, amount: 325.00, receipt: true, status: "approved" },
  { id: "9", date: "2025-01-15", category: "Fuel", description: "Fuel stop — QuikTrip, Kansas City", truck: "T-101", driver: "Mike Johnson", amount: 512.30, receipt: true, status: "approved" },
  { id: "10", date: "2025-01-15", category: "Repairs", description: "Brake pad replacement", truck: "T-105", driver: null, amount: 1200.00, receipt: true, status: "approved" },
];

const categoryColors: Record<string, string> = {
  Fuel: "bg-amber-100 text-amber-700",
  Maintenance: "bg-blue-100 text-blue-700",
  Tolls: "bg-purple-100 text-purple-700",
  Insurance: "bg-emerald-100 text-emerald-700",
  Office: "bg-gray-100 text-gray-700",
  Repairs: "bg-red-100 text-red-700",
};

const columns = [
  { key: "date" as const, label: "Date" },
  { key: "category" as const, label: "Category", render: (v: string) => <Badge className={categoryColors[v] || "bg-gray-100 text-gray-600"}>{v}</Badge> },
  { key: "description" as const, label: "Description" },
  { key: "truck" as const, label: "Truck", render: (v: string | null) => v || <span className="text-gray-400">N/A</span> },
  { key: "driver" as const, label: "Driver", render: (v: string | null) => v || <span className="text-gray-400">—</span> },
  { key: "amount" as const, label: "Amount", render: (v: number) => <span className="font-semibold">{formatCurrency(v)}</span> },
  { key: "receipt" as const, label: "Receipt", render: (v: boolean) => v ? <Badge className="bg-emerald-100 text-emerald-700">Yes</Badge> : <Badge className="bg-gray-100 text-gray-500">No</Badge> },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={v === "approved" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}>{v}</Badge> },
];

export default function ExpensesPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = mockExpenses.filter((e) => {
    const matchSearch = !search || e.description.toLowerCase().includes(search.toLowerCase()) || (e.truck?.toLowerCase().includes(search.toLowerCase()) ?? false) || (e.driver?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchCat = categoryFilter === "all" || e.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const totalExpenses = mockExpenses.reduce((s, e) => s + e.amount, 0);
  const fuelExpenses = mockExpenses.filter(e => e.category === "Fuel").reduce((s, e) => s + e.amount, 0);
  const maintenanceExpenses = mockExpenses.filter(e => ["Maintenance", "Repairs"].includes(e.category)).reduce((s, e) => s + e.amount, 0);

  return (
    <div>
      <PageHeader title="Expense Tracking" description="Track and manage all operational expenses" action={<Button onClick={() => setShowAddModal(true)}><Plus size={16} className="mr-1" /> Add Expense</Button>} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Expenses" value={formatCurrency(totalExpenses)} icon={<DollarSign size={24} />} change="This month" changeType="neutral" />
        <StatCard title="Fuel Cost" value={formatCurrency(fuelExpenses)} icon={<Fuel size={24} />} change={`${((fuelExpenses / totalExpenses) * 100).toFixed(0)}% of total`} changeType="neutral" />
        <StatCard title="Maintenance" value={formatCurrency(maintenanceExpenses)} icon={<Wrench size={24} />} />
        <StatCard title="Pending Approval" value={mockExpenses.filter(e => e.status === "pending").length.toString()} icon={<Receipt size={24} />} change="Needs review" changeType="negative" />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search expenses..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="w-full sm:w-44">
              <option value="all">All Categories</option>
              <option value="Fuel">Fuel</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Tolls">Tolls</option>
              <option value="Insurance">Insurance</option>
              <option value="Office">Office</option>
              <option value="Repairs">Repairs</option>
            </Select>
            <Button variant="outline" size="sm"><Download size={16} className="mr-1" /> Export</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Expense">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Date" type="date" />
            <Select label="Category">
              <option value="">Select category...</option>
              <option>Fuel</option><option>Maintenance</option><option>Tolls</option>
              <option>Insurance</option><option>Office</option><option>Repairs</option><option>Other</option>
            </Select>
          </div>
          <Input label="Description" placeholder="Describe the expense" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Amount ($)" type="number" placeholder="0.00" />
            <Select label="Truck (Optional)">
              <option value="">N/A</option>
              <option>T-101</option><option>T-103</option><option>T-105</option>
              <option>T-108</option><option>T-112</option><option>T-115</option>
            </Select>
          </div>
          <Select label="Driver (Optional)">
            <option value="">N/A</option>
            <option>Mike Johnson</option><option>Sarah Wilson</option><option>Emily Clark</option>
            <option>Tom Davis</option><option>James Brown</option><option>Robert Lee</option>
          </Select>
          <Textarea label="Notes" placeholder="Additional notes..." />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddModal(false)}>Add Expense</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
