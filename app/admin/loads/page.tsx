"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, Textarea, DataTable, PageHeader, StatCard } from "@/components/ui";
import { formatCurrency, formatDate, getStatusColor } from "@/lib/utils";
import { Package, Plus, Search, MapPin, Calendar, DollarSign, Truck } from "lucide-react";

const mockLoads = [
  { id: "1", loadNumber: "LD-8A7B2C", customer: "ABC Logistics", pickupCity: "Dallas, TX", deliveryCity: "Houston, TX", pickupDate: "2025-01-20", deliveryDate: "2025-01-20", driver: "Mike Johnson", truck: "T-101", rate: 2850, miles: 239, weight: "42,000 lbs", equipment: "Dry Van", status: "in_transit" },
  { id: "2", loadNumber: "LD-9C3D4E", customer: "Global Freight", pickupCity: "Chicago, IL", deliveryCity: "Detroit, MI", pickupDate: "2025-01-20", deliveryDate: "2025-01-20", driver: "Sarah Wilson", truck: "T-105", rate: 3200, miles: 282, weight: "38,500 lbs", equipment: "Reefer", status: "dispatched" },
  { id: "3", loadNumber: "LD-1E5F6G", customer: "Southern Dist.", pickupCity: "Atlanta, GA", deliveryCity: "Miami, FL", pickupDate: "2025-01-19", deliveryDate: "2025-01-20", driver: "James Brown", truck: "T-112", rate: 4100, miles: 662, weight: "44,000 lbs", equipment: "Flatbed", status: "delivered" },
  { id: "4", loadNumber: "LD-2H7I8J", customer: "West Coast Freight", pickupCity: "Denver, CO", deliveryCity: "Phoenix, AZ", pickupDate: "2025-01-19", deliveryDate: "2025-01-21", driver: "Tom Davis", truck: "T-108", rate: 3750, miles: 602, weight: "36,000 lbs", equipment: "Dry Van", status: "picked_up" },
  { id: "5", loadNumber: "LD-3K9L0M", customer: "Pacific Goods", pickupCity: "Seattle, WA", deliveryCity: "Portland, OR", pickupDate: "2025-01-18", deliveryDate: "2025-01-20", driver: "Emily Clark", truck: "T-103", rate: 1850, miles: 174, weight: "28,000 lbs", equipment: "Dry Van", status: "in_transit" },
  { id: "6", loadNumber: "LD-4N1O2P", customer: "MidSouth Supply", pickupCity: "Nashville, TN", deliveryCity: "Memphis, TN", pickupDate: "2025-01-21", deliveryDate: "2025-01-21", driver: null, truck: null, rate: 1600, miles: 212, weight: "22,000 lbs", equipment: "Dry Van", status: "pending" },
  { id: "7", loadNumber: "LD-5Q3R4S", customer: "NE Distribution", pickupCity: "Boston, MA", deliveryCity: "New York, NY", pickupDate: "2025-01-21", deliveryDate: "2025-01-21", driver: "Robert Lee", truck: "T-115", rate: 2100, miles: 215, weight: "34,000 lbs", equipment: "Reefer", status: "assigned" },
  { id: "8", loadNumber: "LD-6T5U6V", customer: "Desert Transport", pickupCity: "LA, CA", deliveryCity: "Las Vegas, NV", pickupDate: "2025-01-17", deliveryDate: "2025-01-18", driver: "Tom Davis", truck: "T-108", rate: 2450, miles: 270, weight: "40,000 lbs", equipment: "Flatbed", status: "delivered" },
  { id: "9", loadNumber: "LD-7W8X9Y", customer: "Central Moving Co.", pickupCity: "Kansas City, MO", deliveryCity: "St. Louis, MO", pickupDate: "2025-01-22", deliveryDate: "2025-01-22", driver: null, truck: null, rate: 1200, miles: 248, weight: "18,000 lbs", equipment: "Dry Van", status: "pending" },
  { id: "10", loadNumber: "LD-0Z1A2B", customer: "Coastal Services", pickupCity: "Tampa, FL", deliveryCity: "Jacksonville, FL", pickupDate: "2025-01-22", deliveryDate: "2025-01-22", driver: "James Brown", truck: "T-112", rate: 1950, miles: 200, weight: "32,000 lbs", equipment: "Dry Van", status: "assigned" },
];

const columns = [
  { key: "loadNumber" as const, label: "Load #", render: (v: string) => <span className="font-semibold text-gray-900">{v}</span> },
  { key: "customer" as const, label: "Customer" },
  { key: "pickupCity" as const, label: "Pickup", render: (v: string, row: typeof mockLoads[0]) => (<div><p className="font-medium">{v}</p><p className="text-xs text-gray-400">{row.pickupDate}</p></div>) },
  { key: "deliveryCity" as const, label: "Delivery", render: (v: string, row: typeof mockLoads[0]) => (<div><p className="font-medium">{v}</p><p className="text-xs text-gray-400">{row.deliveryDate}</p></div>) },
  { key: "driver" as const, label: "Driver", render: (v: string | null) => v || <span className="text-gray-400">Unassigned</span> },
  { key: "miles" as const, label: "Miles", render: (v: number) => `${v} mi` },
  { key: "rate" as const, label: "Rate", render: (v: number) => <span className="font-semibold">{formatCurrency(v)}</span> },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={getStatusColor(v)}>{v.replace("_", " ")}</Badge> },
];

export default function LoadsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filtered = mockLoads.filter((l) => {
    const matchSearch = !search || l.loadNumber.toLowerCase().includes(search.toLowerCase()) || l.customer.toLowerCase().includes(search.toLowerCase()) || l.pickupCity.toLowerCase().includes(search.toLowerCase()) || l.deliveryCity.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || l.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalRevenue = mockLoads.reduce((s, l) => s + l.rate, 0);
  const totalMiles = mockLoads.reduce((s, l) => s + l.miles, 0);

  return (
    <div>
      <PageHeader title="Load Management" description="Create, manage, and track all your loads" action={<Button onClick={() => setShowCreateModal(true)}><Plus size={16} className="mr-1" /> Create Load</Button>} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Loads" value={mockLoads.length.toString()} icon={<Package size={24} />} />
        <StatCard title="Active Loads" value={mockLoads.filter(l => !["delivered", "cancelled"].includes(l.status)).length.toString()} icon={<Truck size={24} />} change="In transit / dispatched" changeType="neutral" />
        <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} icon={<DollarSign size={24} />} />
        <StatCard title="Total Miles" value={totalMiles.toLocaleString()} icon={<MapPin size={24} />} />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search loads..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-44">
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="assigned">Assigned</option>
              <option value="dispatched">Dispatched</option>
              <option value="picked_up">Picked Up</option>
              <option value="in_transit">In Transit</option>
              <option value="delivered">Delivered</option>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>

      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create New Load">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Customer" placeholder="Customer name" />
            <Select label="Equipment Type">
              <option value="">Select...</option>
              <option value="dry_van">Dry Van</option>
              <option value="reefer">Reefer</option>
              <option value="flatbed">Flatbed</option>
              <option value="step_deck">Step Deck</option>
            </Select>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Pickup Details</h4>
            <div className="grid grid-cols-2 gap-3">
              <Input label="City, State" placeholder="e.g., Dallas, TX" />
              <Input label="Address" placeholder="Street address" />
              <Input label="Date" type="date" />
              <Input label="Time" type="time" />
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Delivery Details</h4>
            <div className="grid grid-cols-2 gap-3">
              <Input label="City, State" placeholder="e.g., Houston, TX" />
              <Input label="Address" placeholder="Street address" />
              <Input label="Date" type="date" />
              <Input label="Time" type="time" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Input label="Rate ($)" type="number" placeholder="0.00" />
            <Input label="Miles" type="number" placeholder="0" />
            <Input label="Weight" placeholder="e.g., 42,000 lbs" />
          </div>
          <Textarea label="Notes" placeholder="Special instructions or notes..." />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowCreateModal(false)}>Create Load</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
