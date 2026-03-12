"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, DataTable, PageHeader, StatCard } from "@/components/ui";
import { formatCurrency, getStatusColor } from "@/lib/utils";
import { FileText, Plus, Search, DollarSign, Clock, CheckCircle, AlertTriangle, Download } from "lucide-react";

const mockInvoices = [
  { id: "1", invoiceNumber: "INV-2025-0048", customer: "ABC Logistics", loadNumber: "LD-8A7B2C", amount: 2850, tax: 228, total: 3078, status: "paid", issuedDate: "2025-01-15", dueDate: "2025-02-14", paidDate: "2025-01-22", terms: "Net 30" },
  { id: "2", invoiceNumber: "INV-2025-0049", customer: "Global Freight", loadNumber: "LD-9C3D4E", amount: 3200, tax: 256, total: 3456, status: "sent", issuedDate: "2025-01-18", dueDate: "2025-02-17", paidDate: null, terms: "Net 30" },
  { id: "3", invoiceNumber: "INV-2025-0050", customer: "Southern Distribution", loadNumber: "LD-1E5F6G", amount: 4100, tax: 328, total: 4428, status: "paid", issuedDate: "2025-01-10", dueDate: "2025-02-09", paidDate: "2025-01-18", terms: "Net 30" },
  { id: "4", invoiceNumber: "INV-2025-0051", customer: "West Coast Freight", loadNumber: "LD-2H7I8J", amount: 3750, tax: 300, total: 4050, status: "overdue", issuedDate: "2024-12-15", dueDate: "2025-01-14", paidDate: null, terms: "Net 30" },
  { id: "5", invoiceNumber: "INV-2025-0052", customer: "Pacific Goods", loadNumber: "LD-3K9L0M", amount: 1850, tax: 148, total: 1998, status: "draft", issuedDate: "2025-01-20", dueDate: "2025-02-19", paidDate: null, terms: "Net 30" },
  { id: "6", invoiceNumber: "INV-2025-0053", customer: "NE Distribution", loadNumber: "LD-5Q3R4S", amount: 2100, tax: 168, total: 2268, status: "sent", issuedDate: "2025-01-19", dueDate: "2025-02-18", paidDate: null, terms: "Net 30" },
  { id: "7", invoiceNumber: "INV-2025-0054", customer: "Desert Transport", loadNumber: "LD-6T5U6V", amount: 2450, tax: 196, total: 2646, status: "overdue", issuedDate: "2024-12-20", dueDate: "2025-01-19", paidDate: null, terms: "Net 30" },
  { id: "8", invoiceNumber: "INV-2025-0055", customer: "MidSouth Supply", loadNumber: "LD-4N1O2P", amount: 1600, tax: 128, total: 1728, status: "draft", issuedDate: "2025-01-20", dueDate: "2025-02-19", paidDate: null, terms: "Net 30" },
];

const invoiceStatusColors: Record<string, string> = {
  draft: "bg-gray-100 text-gray-600",
  sent: "bg-blue-100 text-blue-700",
  paid: "bg-emerald-100 text-emerald-700",
  overdue: "bg-red-100 text-red-700",
  cancelled: "bg-gray-100 text-gray-500",
};

const columns = [
  { key: "invoiceNumber" as const, label: "Invoice #", render: (v: string) => <span className="font-semibold text-blue-600">{v}</span> },
  { key: "customer" as const, label: "Customer" },
  { key: "loadNumber" as const, label: "Load #" },
  { key: "total" as const, label: "Amount", render: (v: number) => <span className="font-semibold">{formatCurrency(v)}</span> },
  { key: "issuedDate" as const, label: "Issued" },
  { key: "dueDate" as const, label: "Due Date" },
  { key: "paidDate" as const, label: "Paid", render: (v: string | null) => v || <span className="text-gray-400">—</span> },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={invoiceStatusColors[v] || "bg-gray-100 text-gray-600"}>{v}</Badge> },
];

export default function InvoicesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filtered = mockInvoices.filter((inv) => {
    const matchSearch = !search || inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) || inv.customer.toLowerCase().includes(search.toLowerCase()) || inv.loadNumber.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || inv.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalInvoiced = mockInvoices.reduce((s, i) => s + i.total, 0);
  const totalPaid = mockInvoices.filter(i => i.status === "paid").reduce((s, i) => s + i.total, 0);
  const totalOverdue = mockInvoices.filter(i => i.status === "overdue").reduce((s, i) => s + i.total, 0);
  const totalPending = mockInvoices.filter(i => ["sent", "draft"].includes(i.status)).reduce((s, i) => s + i.total, 0);

  return (
    <div>
      <PageHeader title="Invoice Management" description="Create, track, and manage all invoices" action={<Button onClick={() => setShowCreateModal(true)}><Plus size={16} className="mr-1" /> Create Invoice</Button>} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Invoiced" value={formatCurrency(totalInvoiced)} icon={<FileText size={24} />} />
        <StatCard title="Collected" value={formatCurrency(totalPaid)} icon={<CheckCircle size={24} />} change={`${mockInvoices.filter(i => i.status === "paid").length} invoices`} changeType="positive" />
        <StatCard title="Overdue" value={formatCurrency(totalOverdue)} icon={<AlertTriangle size={24} />} change={`${mockInvoices.filter(i => i.status === "overdue").length} invoices`} changeType="negative" />
        <StatCard title="Pending" value={formatCurrency(totalPending)} icon={<Clock size={24} />} change={`${mockInvoices.filter(i => ["sent", "draft"].includes(i.status)).length} invoices`} changeType="neutral" />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search invoices..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-44">
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="sent">Sent</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
            </Select>
            <Button variant="outline" size="sm"><Download size={16} className="mr-1" /> Export</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>

      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create Invoice">
        <div className="space-y-4">
          <Select label="Customer">
            <option value="">Select customer...</option>
            <option>ABC Logistics</option><option>Global Freight</option><option>Southern Distribution</option>
            <option>West Coast Freight</option><option>Pacific Goods</option>
          </Select>
          <Select label="Load">
            <option value="">Select load...</option>
            <option>LD-8A7B2C — Dallas → Houston</option>
            <option>LD-9C3D4E — Chicago → Detroit</option>
            <option>LD-4N1O2P — Nashville → Memphis</option>
          </Select>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Amount ($)" type="number" placeholder="0.00" />
            <Input label="Tax Rate (%)" type="number" placeholder="8" />
            <Input label="Issue Date" type="date" />
            <Select label="Payment Terms">
              <option value="net_15">Net 15</option>
              <option value="net_30">Net 30</option>
              <option value="net_45">Net 45</option>
              <option value="net_60">Net 60</option>
            </Select>
          </div>
          <Input label="Notes" placeholder="Additional notes for this invoice" />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowCreateModal(false)}>Save as Draft</Button>
            <Button className="flex-1" onClick={() => setShowCreateModal(false)}>Create & Send</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
