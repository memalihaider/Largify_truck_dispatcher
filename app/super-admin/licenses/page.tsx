"use client";

import React, { useState } from "react";
import { Card, CardContent, PageHeader, Button, Badge, DataTable, Modal, Input, Select } from "@/components/ui";
import { formatDate, getStatusColor } from "@/lib/utils";
import { Key, Plus, Copy, CheckCircle2 } from "lucide-react";

const licenses = [
  { id: "1", key: "LRG-A1B2C-D3E4F-G5H6I-J7K8L", plan: "Enterprise", company: "Swift Logistics Inc.", isActivated: true, activatedAt: "2024-06-15", expiryDate: "2027-03-15", maxUsers: 999, maxTrucks: 999 },
  { id: "2", key: "LRG-M9N0P-Q1R2S-T3U4V-W5X6Y", plan: "Professional", company: "Roadway Express", isActivated: true, activatedAt: "2024-09-22", expiryDate: "2026-12-01", maxUsers: 25, maxTrucks: 50 },
  { id: "3", key: "LRG-Z7A8B-C9D0E-F1G2H-I3J4K", plan: "Starter", company: "Pacific Freight", isActivated: true, activatedAt: "2026-03-07", expiryDate: "2026-04-15", maxUsers: 5, maxTrucks: 10 },
  { id: "4", key: "LRG-L5M6N-O7P8Q-R9S0T-U1V2W", plan: "Professional", company: null, isActivated: false, activatedAt: null, expiryDate: "2027-01-01", maxUsers: 25, maxTrucks: 50 },
  { id: "5", key: "LRG-X3Y4Z-A5B6C-D7E8F-G9H0I", plan: "Starter", company: null, isActivated: false, activatedAt: null, expiryDate: "2026-12-31", maxUsers: 5, maxTrucks: 10 },
  { id: "6", key: "LRG-J1K2L-M3N4O-P5Q6R-S7T8U", plan: "Enterprise", company: "Eagle Transport", isActivated: true, activatedAt: "2024-03-10", expiryDate: "2027-06-30", maxUsers: 999, maxTrucks: 999 },
];

export default function LicensesPage() {
  const [showModal, setShowModal] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  function copyKey(key: string) {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }

  return (
    <div>
      <PageHeader
        title="License Keys"
        description="Generate and manage license keys for company access"
        actions={
          <Button onClick={() => setShowModal(true)}>
            <Plus size={16} /> Generate License
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-6 mb-8">
        <Card className="p-5">
          <p className="text-sm text-gray-500">Total Licenses</p>
          <p className="text-2xl font-bold text-gray-900">{licenses.length}</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-gray-500">Activated</p>
          <p className="text-2xl font-bold text-emerald-600">{licenses.filter((l) => l.isActivated).length}</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-gray-500">Available</p>
          <p className="text-2xl font-bold text-blue-600">{licenses.filter((l) => !l.isActivated).length}</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-gray-500">Expiring Soon</p>
          <p className="text-2xl font-bold text-amber-600">3</p>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <DataTable
            columns={[
              {
                header: "License Key",
                accessor: (row) => (
                  <div className="flex items-center gap-2">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono">{row.key as string}</code>
                    <button onClick={() => copyKey(row.key as string)} className="text-gray-400 hover:text-blue-600" title="Copy key">
                      {copiedKey === row.key ? <CheckCircle2 size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    </button>
                  </div>
                ),
              },
              {
                header: "Plan",
                accessor: (row) => <Badge className="bg-gray-100 text-gray-700">{row.plan as string}</Badge>,
              },
              {
                header: "Company",
                accessor: (row) => (row.company as string) || <span className="text-gray-400 italic">Unassigned</span>,
              },
              {
                header: "Status",
                accessor: (row) => (
                  <Badge className={(row.isActivated as boolean) ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}>
                    {(row.isActivated as boolean) ? "Activated" : "Available"}
                  </Badge>
                ),
              },
              {
                header: "Expiry",
                accessor: (row) => formatDate(row.expiryDate as string),
              },
              {
                header: "Limits",
                accessor: (row) => (
                  <span className="text-xs text-gray-500">
                    {(row.maxUsers as number) >= 999 ? "∞" : row.maxUsers as number} users · {(row.maxTrucks as number) >= 999 ? "∞" : row.maxTrucks as number} trucks
                  </span>
                ),
              },
            ]}
            data={licenses as unknown as Record<string, unknown>[]}
          />
        </CardContent>
      </Card>

      {/* Generate License Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Generate License Key">
        <form className="space-y-4">
          <Select
            label="Subscription Plan"
            options={[
              { value: "starter", label: "Starter" },
              { value: "professional", label: "Professional" },
              { value: "enterprise", label: "Enterprise" },
            ]}
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Max Users" type="number" placeholder="25" />
            <Input label="Max Trucks" type="number" placeholder="50" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Storage Limit (GB)" type="number" placeholder="25" />
            <Input label="Expiry Date" type="date" />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowModal(false)} type="button">Cancel</Button>
            <Button type="button" onClick={() => setShowModal(false)}>
              <Key size={16} /> Generate Key
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
