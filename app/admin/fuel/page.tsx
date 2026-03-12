"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, DataTable, PageHeader, StatCard } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import { Fuel, Plus, Search, DollarSign, TrendingUp, Truck } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const mockFuelRecords = [
  { id: "1", date: "2025-01-20", truck: "T-101", driver: "Mike Johnson", location: "Pilot — Dallas, TX", gallons: 125.4, pricePerGallon: 3.87, totalCost: 485.50, odometer: 124500, mpg: 6.8 },
  { id: "2", date: "2025-01-19", truck: "T-105", driver: "Sarah Wilson", location: "Love's — Atlanta, GA", gallons: 132.8, pricePerGallon: 3.92, totalCost: 520.58, odometer: 198700, mpg: 6.5 },
  { id: "3", date: "2025-01-18", truck: "T-108", driver: "Tom Davis", location: "TA — Denver, CO", gallons: 128.1, pricePerGallon: 3.89, totalCost: 498.31, odometer: 56300, mpg: 7.1 },
  { id: "4", date: "2025-01-17", truck: "T-103", driver: "Emily Clark", location: "Pilot — Chicago, IL", gallons: 118.5, pricePerGallon: 3.95, totalCost: 468.08, odometer: 89200, mpg: 6.9 },
  { id: "5", date: "2025-01-16", truck: "T-112", driver: "James Brown", location: "Love's — Seattle, WA", gallons: 140.2, pricePerGallon: 4.12, totalCost: 577.62, odometer: 245100, mpg: 6.2 },
  { id: "6", date: "2025-01-15", truck: "T-101", driver: "Mike Johnson", location: "QuikTrip — Kansas City, MO", gallons: 130.5, pricePerGallon: 3.92, totalCost: 511.56, odometer: 123580, mpg: 6.8 },
  { id: "7", date: "2025-01-15", truck: "T-115", driver: "Robert Lee", location: "Flying J — LA, CA", gallons: 145.0, pricePerGallon: 4.25, totalCost: 616.25, odometer: 167800, mpg: 6.4 },
  { id: "8", date: "2025-01-14", truck: "T-108", driver: "Tom Davis", location: "Pilot — Phoenix, AZ", gallons: 122.0, pricePerGallon: 3.85, totalCost: 469.70, odometer: 55680, mpg: 7.1 },
];

const fuelByTruck = [
  { truck: "T-101", gallons: 255.9, cost: 997.06 },
  { truck: "T-103", gallons: 118.5, cost: 468.08 },
  { truck: "T-105", gallons: 132.8, cost: 520.58 },
  { truck: "T-108", gallons: 250.1, cost: 968.01 },
  { truck: "T-112", gallons: 140.2, cost: 577.62 },
  { truck: "T-115", gallons: 145.0, cost: 616.25 },
];

const columns = [
  { key: "date" as const, label: "Date" },
  { key: "truck" as const, label: "Truck", render: (v: string) => <span className="font-semibold">{v}</span> },
  { key: "driver" as const, label: "Driver" },
  { key: "location" as const, label: "Location" },
  { key: "gallons" as const, label: "Gallons", render: (v: number) => `${v.toFixed(1)} gal` },
  { key: "pricePerGallon" as const, label: "$/Gal", render: (v: number) => `$${v.toFixed(2)}` },
  { key: "totalCost" as const, label: "Total", render: (v: number) => <span className="font-semibold">{formatCurrency(v)}</span> },
  { key: "mpg" as const, label: "MPG", render: (v: number) => <Badge className={v >= 7 ? "bg-emerald-100 text-emerald-700" : v >= 6.5 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}>{v.toFixed(1)}</Badge> },
];

export default function FuelPage() {
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = mockFuelRecords.filter((f) => !search || f.truck.toLowerCase().includes(search.toLowerCase()) || f.driver.toLowerCase().includes(search.toLowerCase()) || f.location.toLowerCase().includes(search.toLowerCase()));

  const totalGallons = mockFuelRecords.reduce((s, f) => s + f.gallons, 0);
  const totalCost = mockFuelRecords.reduce((s, f) => s + f.totalCost, 0);
  const avgMpg = mockFuelRecords.reduce((s, f) => s + f.mpg, 0) / mockFuelRecords.length;
  const avgPricePerGal = mockFuelRecords.reduce((s, f) => s + f.pricePerGallon, 0) / mockFuelRecords.length;

  return (
    <div>
      <PageHeader title="Fuel Management" description="Track fuel consumption, costs, and efficiency across your fleet" action={<Button onClick={() => setShowAddModal(true)}><Plus size={16} className="mr-1" /> Add Fuel Record</Button>} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Fuel Cost" value={formatCurrency(totalCost)} icon={<DollarSign size={24} />} change="This period" changeType="neutral" />
        <StatCard title="Total Gallons" value={`${totalGallons.toFixed(0)} gal`} icon={<Fuel size={24} />} />
        <StatCard title="Avg MPG" value={avgMpg.toFixed(1)} icon={<TrendingUp size={24} />} change="Fleet average" changeType="positive" />
        <StatCard title="Avg Price/Gal" value={`$${avgPricePerGal.toFixed(2)}`} icon={<Fuel size={24} />} />
      </div>

      <Card className="mb-8">
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Fuel Cost by Truck</h3>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={fuelByTruck}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="truck" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Bar dataKey="cost" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Fuel Cost" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search fuel records..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Fuel Record">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Date" type="date" />
            <Select label="Truck">
              <option value="">Select truck...</option>
              <option>T-101</option><option>T-103</option><option>T-105</option>
              <option>T-108</option><option>T-112</option><option>T-115</option>
            </Select>
            <Select label="Driver">
              <option value="">Select driver...</option>
              <option>Mike Johnson</option><option>Sarah Wilson</option><option>Emily Clark</option>
              <option>Tom Davis</option><option>James Brown</option><option>Robert Lee</option>
            </Select>
            <Input label="Location" placeholder="Fuel stop name & location" />
            <Input label="Gallons" type="number" placeholder="0.0" />
            <Input label="Price/Gallon ($)" type="number" placeholder="0.00" />
            <Input label="Odometer" type="number" placeholder="Current reading" />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddModal(false)}>Save Record</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
