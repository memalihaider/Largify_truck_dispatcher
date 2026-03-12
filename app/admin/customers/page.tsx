"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, Textarea, DataTable, PageHeader, StatCard } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import { Users, Plus, Search, Mail, Phone, DollarSign, Package } from "lucide-react";

const mockCustomers = [
  { id: "1", name: "ABC Logistics", contact: "John Anderson", email: "john@abclogistics.com", phone: "(555) 100-2001", address: "1200 Commerce Blvd, Dallas, TX 75201", totalLoads: 48, revenue: 148500, balance: 12400, status: "active" },
  { id: "2", name: "Global Freight", contact: "Maria Garcia", email: "maria@globalfreight.com", phone: "(555) 200-3002", address: "456 Shipping Lane, Chicago, IL 60601", totalLoads: 35, revenue: 112000, balance: 8200, status: "active" },
  { id: "3", name: "Southern Distribution", contact: "Robert Chen", email: "robert@southerndist.com", phone: "(555) 300-4003", address: "789 Logistics Dr, Atlanta, GA 30301", totalLoads: 62, revenue: 243000, balance: 0, status: "active" },
  { id: "4", name: "West Coast Freight", contact: "Lisa Park", email: "lisa@wcfreight.com", phone: "(555) 400-5004", address: "321 Pacific Ave, Denver, CO 80201", totalLoads: 28, revenue: 95600, balance: 15800, status: "active" },
  { id: "5", name: "Pacific Goods", contact: "David Kim", email: "david@pacificgoods.com", phone: "(555) 500-6005", address: "555 Harbor Blvd, Seattle, WA 98101", totalLoads: 19, revenue: 42300, balance: 3200, status: "active" },
  { id: "6", name: "MidSouth Supply Co.", contact: "Jane Williams", email: "jane@midsouth.com", phone: "(555) 600-7006", address: "890 Industry Pkwy, Nashville, TN 37201", totalLoads: 8, revenue: 18500, balance: 1600, status: "active" },
  { id: "7", name: "NE Distribution", contact: "Thomas Brown", email: "thomas@nedist.com", phone: "(555) 700-8007", address: "234 Commerce St, Boston, MA 02101", totalLoads: 15, revenue: 38900, balance: 0, status: "active" },
  { id: "8", name: "Desert Transport Inc.", contact: "Sarah Miller", email: "sarah@deserttransport.com", phone: "(555) 800-9008", address: "678 Sun Valley Rd, Phoenix, AZ 85001", totalLoads: 42, revenue: 165200, balance: 22400, status: "inactive" },
];

const columns = [
  {
    key: "name" as const, label: "Company", render: (v: string, row: typeof mockCustomers[0]) => (
      <div>
        <p className="font-semibold text-gray-900">{v}</p>
        <p className="text-xs text-gray-500">{row.contact}</p>
      </div>
    ),
  },
  { key: "email" as const, label: "Email" },
  { key: "phone" as const, label: "Phone" },
  { key: "totalLoads" as const, label: "Total Loads", render: (v: number) => v.toString() },
  { key: "revenue" as const, label: "Revenue", render: (v: number) => <span className="font-semibold">{formatCurrency(v)}</span> },
  { key: "balance" as const, label: "Balance Due", render: (v: number) => v > 0 ? <span className="font-semibold text-red-600">{formatCurrency(v)}</span> : <span className="text-emerald-600">Paid</span> },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={v === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600"}>{v}</Badge> },
];

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = mockCustomers.filter((c) => !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.contact.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()));

  const totalRevenue = mockCustomers.reduce((s, c) => s + c.revenue, 0);
  const totalOutstanding = mockCustomers.reduce((s, c) => s + c.balance, 0);

  return (
    <div>
      <PageHeader title="Customer Management" description="Manage your customer relationships and accounts" action={<Button onClick={() => setShowAddModal(true)}><Plus size={16} className="mr-1" /> Add Customer</Button>} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Customers" value={mockCustomers.length.toString()} icon={<Users size={24} />} />
        <StatCard title="Active Customers" value={mockCustomers.filter(c => c.status === "active").length.toString()} icon={<Users size={24} />} change="Currently active" changeType="positive" />
        <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} icon={<DollarSign size={24} />} />
        <StatCard title="Outstanding Balance" value={formatCurrency(totalOutstanding)} icon={<DollarSign size={24} />} change="Pending collection" changeType="negative" />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Customer">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Company Name" placeholder="Company name" />
            <Input label="Contact Person" placeholder="Full name" />
            <Input label="Email" type="email" placeholder="email@company.com" />
            <Input label="Phone" placeholder="(555) 000-0000" />
          </div>
          <Input label="Address" placeholder="Full address" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="City" placeholder="City" />
            <Input label="State" placeholder="State" />
          </div>
          <Select label="Payment Terms">
            <option value="">Select...</option>
            <option value="net_15">Net 15</option>
            <option value="net_30">Net 30</option>
            <option value="net_45">Net 45</option>
            <option value="net_60">Net 60</option>
            <option value="cod">COD</option>
          </Select>
          <Textarea label="Notes" placeholder="Additional notes..." />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddModal(false)}>Add Customer</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
