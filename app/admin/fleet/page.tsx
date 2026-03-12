"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, DataTable, PageHeader, StatCard, Tabs } from "@/components/ui";
import { getStatusColor } from "@/lib/utils";
import { Truck as TruckIcon, Plus, Search, Wrench, AlertTriangle, CheckCircle } from "lucide-react";

const mockTrucks = [
  { id: "1", unitNumber: "T-101", make: "Freightliner", model: "Cascadia", year: 2022, vin: "1FUJGBDV7CLBP8901", plate: "TX-4829A", status: "active", mileage: 124500, driver: "Mike Johnson", nextMaintenance: "2025-02-15", insurance: "2025-06-30" },
  { id: "2", unitNumber: "T-103", make: "Kenworth", model: "T680", year: 2023, vin: "1XKYD49X04J067892", plate: "IL-7721B", status: "active", mileage: 89200, driver: "Emily Clark", nextMaintenance: "2025-03-01", insurance: "2025-08-15" },
  { id: "3", unitNumber: "T-105", make: "Peterbilt", model: "579", year: 2021, vin: "1XPWD49X7ED394567", plate: "GA-3341C", status: "active", mileage: 198700, driver: "Sarah Wilson", nextMaintenance: "2025-01-25", insurance: "2025-05-20" },
  { id: "4", unitNumber: "T-108", make: "Volvo", model: "VNL 860", year: 2023, vin: "4V4NC9EH5EN163456", plate: "CO-9912D", status: "active", mileage: 56300, driver: "Tom Davis", nextMaintenance: "2025-04-10", insurance: "2025-09-01" },
  { id: "5", unitNumber: "T-112", make: "Freightliner", model: "Cascadia", year: 2020, vin: "1FUJGBDV7CLBP5678", plate: "WA-5567E", status: "maintenance", mileage: 245100, driver: "James Brown", nextMaintenance: "In Shop", insurance: "2025-07-12" },
  { id: "6", unitNumber: "T-115", make: "Kenworth", model: "W990", year: 2022, vin: "1XKYD49X04J098765", plate: "CA-8834F", status: "active", mileage: 167800, driver: "Robert Lee", nextMaintenance: "2025-02-28", insurance: "2025-06-15" },
  { id: "7", unitNumber: "T-118", make: "Mack", model: "Anthem", year: 2021, vin: "1M1AN07Y5EM034567", plate: "FL-2210G", status: "inactive", mileage: 312400, driver: null, nextMaintenance: "N/A", insurance: "Expired" },
];

const mockTrailers = [
  { id: "1", unitNumber: "TR-201", type: "Dry Van", make: "Great Dane", year: 2021, plate: "TX-TR-101", status: "active", length: "53 ft", assignedTruck: "T-101" },
  { id: "2", unitNumber: "TR-205", type: "Reefer", make: "Wabash", year: 2022, plate: "IL-TR-205", status: "active", length: "53 ft", assignedTruck: "T-103" },
  { id: "3", unitNumber: "TR-210", type: "Flatbed", make: "Fontaine", year: 2020, plate: "GA-TR-210", status: "active", length: "48 ft", assignedTruck: "T-105" },
  { id: "4", unitNumber: "TR-215", type: "Dry Van", make: "Hyundai", year: 2023, plate: "CO-TR-215", status: "active", length: "53 ft", assignedTruck: "T-108" },
  { id: "5", unitNumber: "TR-220", type: "Step Deck", make: "Fontaine", year: 2021, plate: "WA-TR-220", status: "maintenance", length: "48 ft", assignedTruck: null },
  { id: "6", unitNumber: "TR-225", type: "Reefer", make: "Great Dane", year: 2022, plate: "CA-TR-225", status: "active", length: "53 ft", assignedTruck: "T-115" },
];

const truckColumns = [
  { key: "unitNumber" as const, label: "Unit #", render: (v: string) => <span className="font-semibold text-gray-900">{v}</span> },
  { key: "make" as const, label: "Vehicle", render: (v: string, row: typeof mockTrucks[0]) => `${row.year} ${v} ${row.model}` },
  { key: "plate" as const, label: "Plate" },
  { key: "mileage" as const, label: "Mileage", render: (v: number) => `${v.toLocaleString()} mi` },
  { key: "driver" as const, label: "Driver", render: (v: string | null) => v || <span className="text-gray-400">Unassigned</span> },
  { key: "nextMaintenance" as const, label: "Next Service" },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={getStatusColor(v)}>{v}</Badge> },
];

const trailerColumns = [
  { key: "unitNumber" as const, label: "Unit #", render: (v: string) => <span className="font-semibold text-gray-900">{v}</span> },
  { key: "type" as const, label: "Type" },
  { key: "make" as const, label: "Make", render: (v: string, row: typeof mockTrailers[0]) => `${row.year} ${v}` },
  { key: "length" as const, label: "Length" },
  { key: "plate" as const, label: "Plate" },
  { key: "assignedTruck" as const, label: "Assigned To", render: (v: string | null) => v || <span className="text-gray-400">Unassigned</span> },
  { key: "status" as const, label: "Status", render: (v: string) => <Badge className={getStatusColor(v)}>{v}</Badge> },
];

export default function FleetPage() {
  const [activeTab, setActiveTab] = useState("trucks");
  const [search, setSearch] = useState("");
  const [showAddTruckModal, setShowAddTruckModal] = useState(false);
  const [showAddTrailerModal, setShowAddTrailerModal] = useState(false);

  const filteredTrucks = mockTrucks.filter((t) => !search || t.unitNumber.toLowerCase().includes(search.toLowerCase()) || t.make.toLowerCase().includes(search.toLowerCase()) || (t.driver?.toLowerCase().includes(search.toLowerCase()) ?? false));
  const filteredTrailers = mockTrailers.filter((t) => !search || t.unitNumber.toLowerCase().includes(search.toLowerCase()) || t.type.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <PageHeader title="Fleet Management" description="Manage trucks, trailers, and maintenance schedules" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Trucks" value={mockTrucks.length.toString()} icon={<TruckIcon size={24} />} />
        <StatCard title="Active Trucks" value={mockTrucks.filter(t => t.status === "active").length.toString()} icon={<CheckCircle size={24} />} change="Running" changeType="positive" />
        <StatCard title="In Maintenance" value={mockTrucks.filter(t => t.status === "maintenance").length.toString()} icon={<Wrench size={24} />} change="Being serviced" changeType="neutral" />
        <StatCard title="Total Trailers" value={mockTrailers.length.toString()} icon={<TruckIcon size={24} />} />
      </div>

      <Tabs tabs={[{ id: "trucks", label: "Trucks" }, { id: "trailers", label: "Trailers" }]} activeTab={activeTab} onTabChange={setActiveTab} />

      <Card className="mt-6">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder={`Search ${activeTab}...`} value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Button size="sm" onClick={() => activeTab === "trucks" ? setShowAddTruckModal(true) : setShowAddTrailerModal(true)}>
              <Plus size={16} className="mr-1" /> Add {activeTab === "trucks" ? "Truck" : "Trailer"}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {activeTab === "trucks" ? (
            <DataTable columns={truckColumns} data={filteredTrucks} />
          ) : (
            <DataTable columns={trailerColumns} data={filteredTrailers} />
          )}
        </CardContent>
      </Card>

      {/* Add Truck Modal */}
      <Modal isOpen={showAddTruckModal} onClose={() => setShowAddTruckModal(false)} title="Add New Truck">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Unit Number" placeholder="e.g., T-120" />
            <Select label="Make">
              <option value="">Select...</option>
              <option>Freightliner</option><option>Kenworth</option><option>Peterbilt</option>
              <option>Volvo</option><option>Mack</option><option>International</option>
            </Select>
            <Input label="Model" placeholder="e.g., Cascadia" />
            <Input label="Year" type="number" placeholder="2024" />
            <Input label="VIN" placeholder="17-character VIN" />
            <Input label="License Plate" placeholder="e.g., TX-1234A" />
          </div>
          <Input label="Current Mileage" type="number" placeholder="0" />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddTruckModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddTruckModal(false)}>Add Truck</Button>
          </div>
        </div>
      </Modal>

      {/* Add Trailer Modal */}
      <Modal isOpen={showAddTrailerModal} onClose={() => setShowAddTrailerModal(false)} title="Add New Trailer">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Unit Number" placeholder="e.g., TR-230" />
            <Select label="Type">
              <option value="">Select...</option>
              <option>Dry Van</option><option>Reefer</option><option>Flatbed</option><option>Step Deck</option><option>Tanker</option>
            </Select>
            <Input label="Make" placeholder="e.g., Great Dane" />
            <Input label="Year" type="number" placeholder="2024" />
            <Input label="Length" placeholder="e.g., 53 ft" />
            <Input label="License Plate" placeholder="e.g., TX-TR-101" />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddTrailerModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddTrailerModal(false)}>Add Trailer</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
