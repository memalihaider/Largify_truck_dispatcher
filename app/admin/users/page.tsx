"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, DataTable, PageHeader, StatCard } from "@/components/ui";
import { Users, Plus, Search, Shield, UserCheck, Mail } from "lucide-react";

const mockUsers = [
  { id: "1", name: "Admin User", email: "admin@company.com", role: "company_admin", status: "active", lastLogin: "2025-01-20 10:30 AM", createdAt: "2024-06-15" },
  { id: "2", name: "Jane Porter", email: "jane@company.com", role: "dispatcher", status: "active", lastLogin: "2025-01-20 09:45 AM", createdAt: "2024-07-20" },
  { id: "3", name: "Mark Thompson", email: "mark@company.com", role: "dispatcher", status: "active", lastLogin: "2025-01-19 04:15 PM", createdAt: "2024-08-10" },
  { id: "4", name: "Lisa Rodriguez", email: "lisa@company.com", role: "manager", status: "active", lastLogin: "2025-01-20 08:00 AM", createdAt: "2024-06-15" },
  { id: "5", name: "Kevin Scott", email: "kevin@company.com", role: "dispatcher", status: "inactive", lastLogin: "2024-12-15 02:30 PM", createdAt: "2024-09-01" },
  { id: "6", name: "Amy Chen", email: "amy@company.com", role: "manager", status: "active", lastLogin: "2025-01-18 11:00 AM", createdAt: "2024-10-05" },
];

const roleLabels: Record<string, string> = {
  company_admin: "Admin",
  dispatcher: "Dispatcher",
  manager: "Manager",
  driver: "Driver",
};

const roleColors: Record<string, string> = {
  company_admin: "bg-purple-100 text-purple-700",
  dispatcher: "bg-blue-100 text-blue-700",
  manager: "bg-emerald-100 text-emerald-700",
  driver: "bg-amber-100 text-amber-700",
};

const columns = [
  {
    key: "name" as const, label: "User", render: (v: string, row: typeof mockUsers[0]) => (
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
  { key: "role" as const, label: "Role", render: (v: string) => <Badge className={roleColors[v] || "bg-gray-100 text-gray-600"}>{roleLabels[v] || v}</Badge> },
  { key: "lastLogin" as const, label: "Last Login" },
  { key: "createdAt" as const, label: "Joined" },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={v === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}>{v}</Badge> },
];

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = mockUsers.filter((u) => {
    const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div>
      <PageHeader title="User Management" description="Manage team members, roles, and access permissions" action={<Button onClick={() => setShowAddModal(true)}><Plus size={16} className="mr-1" /> Invite User</Button>} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Users" value={mockUsers.length.toString()} icon={<Users size={24} />} />
        <StatCard title="Active Users" value={mockUsers.filter(u => u.status === "active").length.toString()} icon={<UserCheck size={24} />} change="Currently active" changeType="positive" />
        <StatCard title="Dispatchers" value={mockUsers.filter(u => u.role === "dispatcher").length.toString()} icon={<Users size={24} />} />
        <StatCard title="Managers" value={mockUsers.filter(u => u.role === "manager").length.toString()} icon={<Shield size={24} />} />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="w-full sm:w-44">
              <option value="all">All Roles</option>
              <option value="company_admin">Admin</option>
              <option value="dispatcher">Dispatcher</option>
              <option value="manager">Manager</option>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Invite New User">
        <div className="space-y-4">
          <Input label="Full Name" placeholder="Full name" />
          <Input label="Email" type="email" placeholder="email@company.com" />
          <Select label="Role">
            <option value="">Select role...</option>
            <option value="dispatcher">Dispatcher</option>
            <option value="manager">Manager</option>
            <option value="company_admin">Admin</option>
          </Select>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <Mail size={14} className="inline mr-1" />
              An invitation email will be sent to the user with instructions to set up their account and password.
            </p>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddModal(false)}>Send Invitation</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
