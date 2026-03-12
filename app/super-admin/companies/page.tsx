"use client";

import React, { useState } from "react";
import { Card, CardContent, PageHeader, Button, Badge, DataTable, Modal, Input, Select } from "@/components/ui";
import { getStatusColor, formatDate } from "@/lib/utils";
import { Building2, Plus, Search, MoreVertical } from "lucide-react";

const companiesData = [
  { id: "1", name: "Swift Logistics Inc.", email: "admin@swiftlogistics.com", phone: "+1 (555) 100-1001", plan: "enterprise", status: "active", trucks: 120, users: 45, licenseExpiry: "2027-03-15", createdAt: "2024-06-12" },
  { id: "2", name: "Roadway Express", email: "ops@roadwayexpress.com", phone: "+1 (555) 200-2002", plan: "professional", status: "active", trucks: 48, users: 18, licenseExpiry: "2026-12-01", createdAt: "2024-09-20" },
  { id: "3", name: "Pacific Freight", email: "info@pacificfreight.com", phone: "+1 (555) 300-3003", plan: "starter", status: "trial", trucks: 8, users: 4, licenseExpiry: "2026-04-15", createdAt: "2026-03-07" },
  { id: "4", name: "Mountain Trucking Co.", email: "dispatch@mountaintruck.com", phone: "+1 (555) 400-4004", plan: "professional", status: "active", trucks: 35, users: 12, licenseExpiry: "2026-11-20", createdAt: "2025-01-15" },
  { id: "5", name: "Delta Haulers", email: "admin@deltahaulers.com", phone: "+1 (555) 500-5005", plan: "starter", status: "suspended", trucks: 6, users: 3, licenseExpiry: "2026-02-28", createdAt: "2025-04-10" },
  { id: "6", name: "Eagle Transport", email: "ops@eagletransport.com", phone: "+1 (555) 600-6006", plan: "enterprise", status: "active", trucks: 200, users: 72, licenseExpiry: "2027-06-30", createdAt: "2024-03-05" },
  { id: "7", name: "Horizon Freight Lines", email: "admin@horizonfl.com", phone: "+1 (555) 700-7007", plan: "professional", status: "active", trucks: 55, users: 20, licenseExpiry: "2026-09-15", createdAt: "2025-07-22" },
  { id: "8", name: "Valley Express", email: "info@valleyexpress.com", phone: "+1 (555) 800-8008", plan: "starter", status: "expired", trucks: 10, users: 5, licenseExpiry: "2026-01-31", createdAt: "2025-02-18" },
];

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showModal, setShowModal] = useState(false);

  const filtered = companiesData.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === "all" || c.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <PageHeader
        title="Company Management"
        description="Manage all registered trucking companies on the platform"
        actions={
          <Button onClick={() => setShowModal(true)}>
            <Plus size={16} /> Add Company
          </Button>
        }
      />

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="flex flex-col sm:flex-row gap-4 py-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search companies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="trial">Trial</option>
            <option value="suspended">Suspended</option>
            <option value="expired">Expired</option>
          </select>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <DataTable
            columns={[
              {
                header: "Company",
                accessor: (row) => (
                  <div>
                    <p className="font-medium text-gray-900">{row.name as string}</p>
                    <p className="text-xs text-gray-500">{row.email as string}</p>
                  </div>
                ),
              },
              {
                header: "Plan",
                accessor: (row) => (
                  <Badge className="bg-gray-100 text-gray-700 capitalize">{row.plan as string}</Badge>
                ),
              },
              {
                header: "Status",
                accessor: (row) => (
                  <Badge className={getStatusColor(row.status as string)}>{row.status as string}</Badge>
                ),
              },
              { header: "Trucks", accessor: "trucks" },
              { header: "Users", accessor: "users" },
              {
                header: "License Expiry",
                accessor: (row) => formatDate(row.licenseExpiry as string),
              },
              {
                header: "Actions",
                accessor: () => (
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical size={16} />
                  </button>
                ),
                className: "text-right",
              },
            ]}
            data={filtered as Record<string, unknown>[]}
            emptyMessage="No companies found"
          />
        </CardContent>
      </Card>

      {/* Add Company Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add New Company" size="lg">
        <form className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Company Name" placeholder="Enter company name" required />
            <Input label="Email" type="email" placeholder="admin@company.com" required />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000" />
            <Select
              label="Subscription Plan"
              options={[
                { value: "starter", label: "Starter" },
                { value: "professional", label: "Professional" },
                { value: "enterprise", label: "Enterprise" },
              ]}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Max Trucks" type="number" placeholder="10" />
            <Input label="Max Users" type="number" placeholder="5" />
          </div>
          <Input label="Address" placeholder="Full company address" />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowModal(false)} type="button">Cancel</Button>
            <Button type="button" onClick={() => setShowModal(false)}>Create Company</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
