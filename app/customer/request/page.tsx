"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Button, Input, Select, Textarea, PageHeader } from "@/components/ui";
import { Package, MapPin, Calendar, Truck, CheckCircle } from "lucide-react";

export default function RequestDeliveryPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div>
        <PageHeader title="Request Delivery" description="Submit a new delivery request" />
        <Card>
          <CardContent className="py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Request Submitted!</h2>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              Your delivery request has been submitted successfully. Our dispatch team will review it and assign a driver shortly. You&apos;ll receive a tracking number via email.
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => setSubmitted(false)}>Submit Another</Button>
              <Button onClick={() => window.location.href = "/customer/shipments"}>View Shipments</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Request Delivery" description="Submit a new delivery request for our dispatch team" />

      <div className="max-w-3xl">
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <MapPin size={20} className="text-emerald-500" />
              <h3 className="font-semibold text-gray-900">Pickup Information</h3>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Company / Facility Name" placeholder="e.g., ABC Warehouse" />
            <Input label="Address" placeholder="Street address" />
            <div className="grid grid-cols-3 gap-4">
              <Input label="City" placeholder="City" />
              <Input label="State" placeholder="State" />
              <Input label="ZIP Code" placeholder="ZIP" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Contact Name" placeholder="Person at pickup" />
              <Input label="Phone" placeholder="(555) 000-0000" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Pickup Date" type="date" />
              <Input label="Pickup Time" type="time" />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <MapPin size={20} className="text-red-500" />
              <h3 className="font-semibold text-gray-900">Delivery Information</h3>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Company / Facility Name" placeholder="e.g., XYZ Distribution Center" />
            <Input label="Address" placeholder="Street address" />
            <div className="grid grid-cols-3 gap-4">
              <Input label="City" placeholder="City" />
              <Input label="State" placeholder="State" />
              <Input label="ZIP Code" placeholder="ZIP" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Contact Name" placeholder="Receiving contact" />
              <Input label="Phone" placeholder="(555) 000-0000" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Delivery Date" type="date" />
              <Input label="Delivery Time" type="time" />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Truck size={20} className="text-blue-600" />
              <h3 className="font-semibold text-gray-900">Load Details</h3>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Select label="Equipment Type">
                <option value="">Select equipment...</option>
                <option value="dry_van">Dry Van</option>
                <option value="reefer">Refrigerated (Reefer)</option>
                <option value="flatbed">Flatbed</option>
                <option value="step_deck">Step Deck</option>
                <option value="tanker">Tanker</option>
              </Select>
              <Input label="Weight (lbs)" type="number" placeholder="Estimated weight" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Commodity" placeholder="Type of goods" />
              <Input label="Dimensions (optional)" placeholder="L x W x H" />
            </div>
            {/* Temperature control for reefer */}
            <Input label="Temperature Requirements (if reefer)" placeholder="e.g., 34°F — 38°F" />
            <Textarea label="Special Instructions" placeholder="Any special handling, loading/unloading requirements, or notes..." rows={4} />
          </CardContent>
        </Card>

        <div className="flex gap-3 justify-end">
          <Button variant="outline">Save as Draft</Button>
          <Button onClick={() => setSubmitted(true)}>
            <Package size={16} className="mr-1" /> Submit Request
          </Button>
        </div>
      </div>
    </div>
  );
}
