"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, DataTable, PageHeader, StatCard, Input, Select } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import { FileText, Search, DollarSign, CheckCircle, Clock, AlertTriangle, Download } from "lucide-react";

const mockInvoices = [
  { id: "1", invoiceNumber: "INV-2025-0048", description: "Shipment Dallas → Houston", amount: 3078, status: "paid", issuedDate: "2025-01-15", dueDate: "2025-02-14", paidDate: "2025-01-22" },
  { id: "2", invoiceNumber: "INV-2025-0050", description: "Shipment Atlanta → Miami", amount: 4428, status: "paid", issuedDate: "2025-01-10", dueDate: "2025-02-09", paidDate: "2025-01-18" },
  { id: "3", invoiceNumber: "INV-2025-0051", description: "Shipment Denver → Phoenix", amount: 4050, status: "overdue", issuedDate: "2024-12-15", dueDate: "2025-01-14", paidDate: null },
  { id: "4", invoiceNumber: "INV-2025-0052", description: "Shipment Seattle → Portland", amount: 1998, status: "sent", issuedDate: "2025-01-20", dueDate: "2025-02-19", paidDate: null },
  { id: "5", invoiceNumber: "INV-2025-0055", description: "Shipment Nashville → Memphis", amount: 1728, status: "sent", issuedDate: "2025-01-20", dueDate: "2025-02-19", paidDate: null },
  { id: "6", invoiceNumber: "INV-2025-0040", description: "Shipment Boston → Philadelphia", amount: 2850, status: "paid", issuedDate: "2024-12-20", dueDate: "2025-01-19", paidDate: "2025-01-10" },
];

const invoiceStatusColors: Record<string, string> = {
  sent: "bg-blue-100 text-blue-700",
  paid: "bg-emerald-100 text-emerald-700",
  overdue: "bg-red-100 text-red-700",
};

const columns = [
  { key: "invoiceNumber" as const, label: "Invoice #", render: (v: string) => <span className="font-semibold text-blue-600">{v}</span> },
  { key: "description" as const, label: "Description" },
  { key: "amount" as const, label: "Amount", render: (v: number) => <span className="font-semibold">{formatCurrency(v)}</span> },
  { key: "issuedDate" as const, label: "Issued" },
  { key: "dueDate" as const, label: "Due Date" },
  { key: "paidDate" as const, label: "Paid", render: (v: string | null) => v || <span className="text-gray-400">—</span> },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={invoiceStatusColors[v] || "bg-gray-100 text-gray-600"}>{v}</Badge> },
];

export default function CustomerInvoicesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = mockInvoices.filter((inv) => {
    const matchSearch = !search || inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) || inv.description.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || inv.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalDue = mockInvoices.filter(i => ["sent", "overdue"].includes(i.status)).reduce((s, i) => s + i.amount, 0);
  const totalPaid = mockInvoices.filter(i => i.status === "paid").reduce((s, i) => s + i.amount, 0);

  return (
    <div>
      <PageHeader title="My Invoices" description="View and manage your invoices and payment history" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Invoices" value={mockInvoices.length.toString()} icon={<FileText size={24} />} />
        <StatCard title="Amount Due" value={formatCurrency(totalDue)} icon={<DollarSign size={24} />} change={`${mockInvoices.filter(i => ["sent", "overdue"].includes(i.status)).length} invoices`} changeType="negative" />
        <StatCard title="Total Paid" value={formatCurrency(totalPaid)} icon={<CheckCircle size={24} />} changeType="positive" />
        <StatCard title="Overdue" value={mockInvoices.filter(i => i.status === "overdue").length.toString()} icon={<AlertTriangle size={24} />} change="Needs attention" changeType="negative" />
      </div>

      {/* Payment Info */}
      {mockInvoices.some(i => ["sent", "overdue"].includes(i.status)) && (
        <Card className="mb-6 border-blue-200 bg-blue-50/50">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <DollarSign size={20} className="text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-blue-800">Payment Information</p>
                <p className="text-sm text-blue-700 mt-1">
                  To make a payment, contact our billing team at <span className="font-medium">billing@largify.com</span> or call <span className="font-medium">(555) 100-2000</span>. We accept bank transfers, checks, and money orders. Please reference your invoice number when making payment.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search invoices..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-44">
              <option value="all">All Status</option>
              <option value="sent">Pending</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
            </Select>
            <Button variant="outline" size="sm"><Download size={16} className="mr-1" /> Download All</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>
    </div>
  );
}
