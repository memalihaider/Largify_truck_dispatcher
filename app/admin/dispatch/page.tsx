"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Modal, Input, Select, Textarea } from "@/components/ui";
import { formatCurrency, getStatusColor } from "@/lib/utils";
import { MapPin, Phone, Truck, Clock, Plus, Filter, GripVertical, User } from "lucide-react";

type DispatchLoad = {
  id: string;
  loadNumber: string;
  status: "pending" | "assigned" | "dispatched" | "picked_up" | "in_transit" | "delivered";
  pickup: { city: string; state: string; date: string; time: string };
  delivery: { city: string; state: string; date: string; time: string };
  customer: string;
  rate: number;
  miles: number;
  weight: string;
  equipment: string;
  driver?: string;
  truck?: string;
  priority: "low" | "normal" | "high" | "urgent";
};

const mockLoads: DispatchLoad[] = [
  { id: "1", loadNumber: "LD-8A7B2C", status: "pending", pickup: { city: "Dallas", state: "TX", date: "2025-01-20", time: "08:00" }, delivery: { city: "Houston", state: "TX", date: "2025-01-20", time: "14:00" }, customer: "ABC Logistics", rate: 2850, miles: 239, weight: "42,000 lbs", equipment: "Dry Van", priority: "high" },
  { id: "2", loadNumber: "LD-9C3D4E", status: "assigned", pickup: { city: "Chicago", state: "IL", date: "2025-01-20", time: "06:00" }, delivery: { city: "Detroit", state: "MI", date: "2025-01-20", time: "12:00" }, customer: "Global Freight", rate: 3200, miles: 282, weight: "38,500 lbs", equipment: "Reefer", driver: "Mike Johnson", truck: "T-101", priority: "normal" },
  { id: "3", loadNumber: "LD-1E5F6G", status: "dispatched", pickup: { city: "Atlanta", state: "GA", date: "2025-01-19", time: "10:00" }, delivery: { city: "Miami", state: "FL", date: "2025-01-20", time: "16:00" }, customer: "Southern Dist.", rate: 4100, miles: 662, weight: "44,000 lbs", equipment: "Flatbed", driver: "Sarah Wilson", truck: "T-105", priority: "normal" },
  { id: "4", loadNumber: "LD-2H7I8J", status: "picked_up", pickup: { city: "Denver", state: "CO", date: "2025-01-19", time: "07:00" }, delivery: { city: "Phoenix", state: "AZ", date: "2025-01-21", time: "09:00" }, customer: "West Coast Freight", rate: 3750, miles: 602, weight: "36,000 lbs", equipment: "Dry Van", driver: "Tom Davis", truck: "T-108", priority: "low" },
  { id: "5", loadNumber: "LD-3K9L0M", status: "in_transit", pickup: { city: "Seattle", state: "WA", date: "2025-01-18", time: "05:00" }, delivery: { city: "Portland", state: "OR", date: "2025-01-20", time: "11:00" }, customer: "Pacific Goods", rate: 1850, miles: 174, weight: "28,000 lbs", equipment: "Dry Van", driver: "James Brown", truck: "T-112", priority: "urgent" },
  { id: "6", loadNumber: "LD-4N1O2P", status: "pending", pickup: { city: "Nashville", state: "TN", date: "2025-01-21", time: "09:00" }, delivery: { city: "Memphis", state: "TN", date: "2025-01-21", time: "13:00" }, customer: "MidSouth Supply", rate: 1600, miles: 212, weight: "22,000 lbs", equipment: "Dry Van", priority: "normal" },
  { id: "7", loadNumber: "LD-5Q3R4S", status: "assigned", pickup: { city: "Boston", state: "MA", date: "2025-01-21", time: "07:00" }, delivery: { city: "New York", state: "NY", date: "2025-01-21", time: "12:00" }, customer: "NE Distribution", rate: 2100, miles: 215, weight: "34,000 lbs", equipment: "Reefer", driver: "Emily Clark", truck: "T-103", priority: "high" },
  { id: "8", loadNumber: "LD-6T5U6V", status: "delivered", pickup: { city: "LA", state: "CA", date: "2025-01-17", time: "06:00" }, delivery: { city: "Las Vegas", state: "NV", date: "2025-01-18", time: "10:00" }, customer: "Desert Transport", rate: 2450, miles: 270, weight: "40,000 lbs", equipment: "Flatbed", driver: "Robert Lee", truck: "T-115", priority: "low" },
];

const availableDrivers = [
  { name: "Mike Johnson", truck: "T-101", status: "available", phone: "(555) 123-4567" },
  { name: "Emily Clark", truck: "T-103", status: "available", phone: "(555) 234-5678" },
  { name: "Sarah Wilson", truck: "T-105", status: "on_load", phone: "(555) 345-6789" },
  { name: "Tom Davis", truck: "T-108", status: "on_load", phone: "(555) 456-7890" },
  { name: "James Brown", truck: "T-112", status: "on_load", phone: "(555) 567-8901" },
  { name: "Robert Lee", truck: "T-115", status: "available", phone: "(555) 678-9012" },
];

const statusColumns = [
  { key: "pending", label: "Pending", color: "bg-gray-100" },
  { key: "assigned", label: "Assigned", color: "bg-blue-50" },
  { key: "dispatched", label: "Dispatched", color: "bg-indigo-50" },
  { key: "in_transit", label: "In Transit", color: "bg-amber-50" },
  { key: "delivered", label: "Delivered", color: "bg-emerald-50" },
];

const priorityColors: Record<string, string> = {
  low: "bg-gray-100 text-gray-600",
  normal: "bg-blue-100 text-blue-700",
  high: "bg-orange-100 text-orange-700",
  urgent: "bg-red-100 text-red-700",
};

export default function DispatchBoard() {
  const [view, setView] = useState<"board" | "list">("board");
  const [selectedLoad, setSelectedLoad] = useState<DispatchLoad | null>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredLoads = filterStatus === "all" ? mockLoads : mockLoads.filter((l) => l.status === filterStatus);

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dispatch Board</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and assign loads to drivers in real-time</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button onClick={() => setView("board")} className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${view === "board" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"}`}>Board</button>
            <button onClick={() => setView("list")} className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${view === "list" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"}`}>List</button>
          </div>
          <Button size="sm"><Plus size={16} className="mr-1" /> New Load</Button>
        </div>
      </div>

      {/* Available Drivers */}
      <Card className="mb-6">
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Available Drivers</h3>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {availableDrivers.map((driver) => (
              <div key={driver.name} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border shrink-0 ${
                driver.status === "available" ? "bg-emerald-50 border-emerald-200" : "bg-gray-50 border-gray-200 opacity-60"
              }`}>
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-semibold text-blue-700">
                  {driver.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{driver.name}</p>
                  <p className="text-xs text-gray-500">{driver.truck} · {driver.status === "available" ? "Available" : "On Load"}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {view === "board" ? (
        /* Kanban Board View */
        <div className="flex gap-4 overflow-x-auto pb-4">
          {statusColumns.map((col) => {
            const colLoads = mockLoads.filter((l) => l.status === col.key || (col.key === "in_transit" && l.status === "picked_up"));
            return (
              <div key={col.key} className="min-w-[300px] flex-1">
                <div className={`${col.color} rounded-t-xl px-4 py-3 border border-b-0 border-gray-200`}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-700">{col.label}</h3>
                    <span className="text-xs font-medium bg-white px-2 py-0.5 rounded-full text-gray-600">{colLoads.length}</span>
                  </div>
                </div>
                <div className="border border-t-0 border-gray-200 rounded-b-xl bg-gray-50/50 p-3 min-h-[400px] space-y-3">
                  {colLoads.map((load) => (
                    <div
                      key={load.id}
                      onClick={() => { setSelectedLoad(load); setShowAssignModal(true); }}
                      className="bg-white rounded-lg border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-gray-900">{load.loadNumber}</span>
                        <Badge className={priorityColors[load.priority]}>{load.priority}</Badge>
                      </div>
                      <div className="space-y-1.5 mb-3">
                        <div className="flex items-center gap-1.5 text-xs text-gray-600">
                          <MapPin size={12} className="text-emerald-500" />
                          <span>{load.pickup.city}, {load.pickup.state}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-600">
                          <MapPin size={12} className="text-red-500" />
                          <span>{load.delivery.city}, {load.delivery.state}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{load.miles} mi · {load.equipment}</span>
                        <span className="font-semibold text-gray-900">{formatCurrency(load.rate)}</span>
                      </div>
                      {load.driver && (
                        <div className="mt-2 pt-2 border-t border-gray-100 flex items-center gap-1.5 text-xs text-gray-600">
                          <User size={12} />
                          <span>{load.driver}</span>
                          <span className="text-gray-400">· {load.truck}</span>
                        </div>
                      )}
                    </div>
                  ))}
                  {colLoads.length === 0 && (
                    <div className="flex items-center justify-center h-32 text-sm text-gray-400">No loads</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="assigned">Assigned</option>
                <option value="dispatched">Dispatched</option>
                <option value="in_transit">In Transit</option>
                <option value="delivered">Delivered</option>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-6 py-3 font-medium text-gray-500">Load #</th>
                    <th className="text-left px-6 py-3 font-medium text-gray-500">Route</th>
                    <th className="text-left px-6 py-3 font-medium text-gray-500">Customer</th>
                    <th className="text-left px-6 py-3 font-medium text-gray-500">Driver</th>
                    <th className="text-left px-6 py-3 font-medium text-gray-500">Rate</th>
                    <th className="text-left px-6 py-3 font-medium text-gray-500">Status</th>
                    <th className="text-left px-6 py-3 font-medium text-gray-500">Priority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredLoads.map((load) => (
                    <tr key={load.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => { setSelectedLoad(load); setShowAssignModal(true); }}>
                      <td className="px-6 py-3 font-medium text-gray-900">{load.loadNumber}</td>
                      <td className="px-6 py-3 text-gray-600">{load.pickup.city}, {load.pickup.state} → {load.delivery.city}, {load.delivery.state}</td>
                      <td className="px-6 py-3 text-gray-600">{load.customer}</td>
                      <td className="px-6 py-3 text-gray-600">{load.driver || "—"}</td>
                      <td className="px-6 py-3 font-medium text-gray-900">{formatCurrency(load.rate)}</td>
                      <td className="px-6 py-3"><Badge className={getStatusColor(load.status)}>{load.status.replace("_", " ")}</Badge></td>
                      <td className="px-6 py-3"><Badge className={priorityColors[load.priority]}>{load.priority}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Assign / Detail Modal */}
      <Modal isOpen={showAssignModal} onClose={() => { setShowAssignModal(false); setSelectedLoad(null); }} title={selectedLoad ? `Load ${selectedLoad.loadNumber}` : "Load Details"}>
        {selectedLoad && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500 font-medium">Pickup</label>
                <p className="text-sm font-medium">{selectedLoad.pickup.city}, {selectedLoad.pickup.state}</p>
                <p className="text-xs text-gray-500">{selectedLoad.pickup.date} at {selectedLoad.pickup.time}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium">Delivery</label>
                <p className="text-sm font-medium">{selectedLoad.delivery.city}, {selectedLoad.delivery.state}</p>
                <p className="text-xs text-gray-500">{selectedLoad.delivery.date} at {selectedLoad.delivery.time}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium">Customer</label>
                <p className="text-sm font-medium">{selectedLoad.customer}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium">Rate</label>
                <p className="text-sm font-medium">{formatCurrency(selectedLoad.rate)}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium">Miles / Weight</label>
                <p className="text-sm font-medium">{selectedLoad.miles} mi / {selectedLoad.weight}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium">Equipment</label>
                <p className="text-sm font-medium">{selectedLoad.equipment}</p>
              </div>
            </div>
            {!selectedLoad.driver && (
              <>
                <hr className="border-gray-200" />
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Assign Driver</label>
                  <Select>
                    <option value="">Select a driver...</option>
                    {availableDrivers.filter(d => d.status === "available").map(d => (
                      <option key={d.name} value={d.name}>{d.name} — {d.truck}</option>
                    ))}
                  </Select>
                </div>
                <Button className="w-full">Assign & Dispatch</Button>
              </>
            )}
            {selectedLoad.driver && (
              <>
                <hr className="border-gray-200" />
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-sm font-semibold text-blue-700">
                    {selectedLoad.driver.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{selectedLoad.driver}</p>
                    <p className="text-xs text-gray-500">Truck: {selectedLoad.truck}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
