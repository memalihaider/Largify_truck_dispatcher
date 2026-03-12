"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, Input } from "@/components/ui";
import { getStatusColor } from "@/lib/utils";
import { Search, MapPin, Package, Clock, CheckCircle, Truck } from "lucide-react";

const trackingData = {
  trackingNumber: "TRK-2025-0001",
  origin: "Dallas, TX",
  destination: "Houston, TX",
  status: "in_transit",
  driver: "Mike Johnson",
  truck: "T-101",
  pickupDate: "Jan 20, 2025 — 8:00 AM",
  estDelivery: "Jan 20, 2025 — 2:00 PM",
  weight: "42,000 lbs",
  equipment: "Dry Van",
  updates: [
    { time: "10:30 AM", date: "Jan 20, 2025", status: "in_transit", location: "Waco, TX", note: "En route — 120mi remaining to destination", icon: Truck },
    { time: "8:45 AM", date: "Jan 20, 2025", status: "in_transit", location: "Dallas, TX (I-35 South)", note: "Departed pickup location, heading south", icon: Truck },
    { time: "8:15 AM", date: "Jan 20, 2025", status: "picked_up", location: "Dallas, TX", note: "Picked up — all documents signed. BOL #BL-48291", icon: Package },
    { time: "7:30 AM", date: "Jan 20, 2025", status: "dispatched", location: "Dallas, TX", note: "Driver arrived at pickup location", icon: MapPin },
    { time: "6:00 PM", date: "Jan 19, 2025", status: "dispatched", location: "—", note: "Driver dispatched — ETA pickup 7:30 AM", icon: Clock },
    { time: "2:00 PM", date: "Jan 19, 2025", status: "assigned", location: "—", note: "Load assigned to driver Mike Johnson (T-101)", icon: CheckCircle },
    { time: "10:00 AM", date: "Jan 19, 2025", status: "pending", location: "—", note: "Shipment created — awaiting driver assignment", icon: Package },
  ],
};

export default function TrackingPage() {
  const [trackingInput, setTrackingInput] = useState("");
  const [showResult, setShowResult] = useState(true);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Track Shipment</h1>
        <p className="text-sm text-gray-500 mt-1">Enter your tracking number to see real-time updates</p>
      </div>

      {/* Search Box */}
      <Card className="mb-8">
        <CardContent className="py-8">
          <div className="max-w-xl mx-auto">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Enter tracking number (e.g., TRK-2025-0001)"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <Button onClick={() => setShowResult(true)} className="px-6">Track</Button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">Example: TRK-2025-0001</p>
          </div>
        </CardContent>
      </Card>

      {showResult && (
        <div className="space-y-6">
          {/* Shipment Summary */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{trackingData.trackingNumber}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <MapPin size={14} className="text-emerald-500" />
                    <span>{trackingData.origin}</span>
                    <span className="text-gray-300">→</span>
                    <MapPin size={14} className="text-red-500" />
                    <span>{trackingData.destination}</span>
                  </div>
                </div>
                <Badge className={getStatusColor(trackingData.status)} >{trackingData.status.replace("_", " ")}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  {["Booked", "Picked Up", "In Transit", "Delivered"].map((step, idx) => (
                    <div key={step} className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        idx <= 2 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"
                      }`}>{idx + 1}</div>
                      <span className="text-xs text-gray-500 mt-1">{step}</span>
                    </div>
                  ))}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: "66%" }}></div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div><span className="text-gray-500">Driver:</span><p className="font-medium">{trackingData.driver}</p></div>
                <div><span className="text-gray-500">Pickup:</span><p className="font-medium">{trackingData.pickupDate}</p></div>
                <div><span className="text-gray-500">Est. Delivery:</span><p className="font-medium">{trackingData.estDelivery}</p></div>
                <div><span className="text-gray-500">Equipment:</span><p className="font-medium">{trackingData.equipment} · {trackingData.weight}</p></div>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-gray-900">Tracking History</h3>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-5 top-3 bottom-3 w-0.5 bg-gray-200"></div>
                <div className="space-y-6">
                  {trackingData.updates.map((update, i) => {
                    const Icon = update.icon;
                    return (
                      <div key={i} className="flex gap-4 relative">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 ${
                          i === 0 ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500"
                        }`}>
                          <Icon size={18} />
                        </div>
                        <div className="pt-1">
                          <p className="text-sm font-medium text-gray-900">{update.note}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                            <span>{update.date} at {update.time}</span>
                            {update.location !== "—" && <span>· {update.location}</span>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
