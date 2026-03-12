"use client";

import React, { useState } from "react";
import { Card, CardContent, PageHeader, Button, Badge, Modal, Input } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import { CreditCard, Plus, CheckCircle2, Edit2 } from "lucide-react";

const plans = [
  {
    id: "1", name: "Starter", tier: "starter", priceMonthly: 3500, priceYearly: 35000,
    maxUsers: 5, maxTrucks: 10, maxStorageGB: 5, isActive: true,
    features: ["Dispatch management", "Fleet tracking", "Basic reporting", "Email support", "5 GB storage"],
    currentSubscribers: 187,
  },
  {
    id: "2", name: "Professional", tier: "professional", priceMonthly: 15000, priceYearly: 150000,
    maxUsers: 25, maxTrucks: 50, maxStorageGB: 25, isActive: true,
    features: ["Everything in Starter", "Advanced dispatch board", "Full analytics suite", "Priority support", "Customer portal", "Route optimization", "25 GB storage"],
    currentSubscribers: 215,
  },
  {
    id: "3", name: "Enterprise", tier: "enterprise", priceMonthly: 50000, priceYearly: 500000,
    maxUsers: -1, maxTrucks: -1, maxStorageGB: 100, isActive: true,
    features: ["Everything in Professional", "Unlimited trucks", "Unlimited users", "White-label branding", "Dedicated account manager", "API access", "Custom integrations", "100 GB storage"],
    currentSubscribers: 65,
  },
];

export default function SubscriptionsPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <PageHeader
        title="Subscription Plans"
        description="Manage SaaS subscription plans and pricing tiers"
        actions={
          <Button onClick={() => setShowModal(true)}>
            <Plus size={16} /> New Plan
          </Button>
        }
      />

      {/* Plan summary */}
      <div className="grid sm:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 text-center">
          <p className="text-sm text-gray-500">Total Subscribers</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">467</p>
          <p className="text-xs text-emerald-600 mt-1">+12% this month</p>
        </Card>
        <Card className="p-6 text-center">
          <p className="text-sm text-gray-500">Monthly Recurring Revenue</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{formatCurrency(54500)}</p>
          <p className="text-xs text-emerald-600 mt-1">+6.4% vs last month</p>
        </Card>
        <Card className="p-6 text-center">
          <p className="text-sm text-gray-500">Annual Run Rate</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{formatCurrency(654000)}</p>
          <p className="text-xs text-emerald-600 mt-1">+18% vs last year</p>
        </Card>
      </div>

      {/* Plans grid */}
      <div className="grid sm:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} className="overflow-hidden">
            <div className={`px-6 py-4 ${plan.tier === "enterprise" ? "bg-blue-600" : plan.tier === "professional" ? "bg-indigo-50" : "bg-gray-50"}`}>
              <div className="flex items-center justify-between">
                <h3 className={`text-lg font-bold ${plan.tier === "enterprise" ? "text-white" : "text-gray-900"}`}>{plan.name}</h3>
                <button className={`${plan.tier === "enterprise" ? "text-blue-200 hover:text-white" : "text-gray-400 hover:text-gray-600"}`}>
                  <Edit2 size={16} />
                </button>
              </div>
              <div className="mt-2">
                <span className={`text-3xl font-bold ${plan.tier === "enterprise" ? "text-white" : "text-gray-900"}`}>
                  {formatCurrency(plan.priceMonthly)}
                </span>
                <span className={plan.tier === "enterprise" ? "text-blue-200" : "text-gray-500"}>/month</span>
              </div>
              <p className={`text-sm mt-1 ${plan.tier === "enterprise" ? "text-blue-200" : "text-gray-500"}`}>
                {formatCurrency(plan.priceYearly)}/year
              </p>
            </div>
            <CardContent>
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                <span className="text-sm text-gray-500">Active subscribers</span>
                <span className="text-lg font-bold text-gray-900">{plan.currentSubscribers}</span>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Max Users</span>
                  <span className="font-medium text-gray-900">{plan.maxUsers === -1 ? "Unlimited" : plan.maxUsers}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Max Trucks</span>
                  <span className="font-medium text-gray-900">{plan.maxTrucks === -1 ? "Unlimited" : plan.maxTrucks}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Storage</span>
                  <span className="font-medium text-gray-900">{plan.maxStorageGB} GB</span>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-4">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Features</p>
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <Badge className={plan.isActive ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-700"}>
                  {plan.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create Plan Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Subscription Plan">
        <form className="space-y-4">
          <Input label="Plan Name" placeholder="e.g., Professional Plus" required />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Monthly Price (Rs)" type="number" placeholder="15000" required />
            <Input label="Yearly Price (Rs)" type="number" placeholder="150000" required />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <Input label="Max Users" type="number" placeholder="25" />
            <Input label="Max Trucks" type="number" placeholder="50" />
            <Input label="Storage (GB)" type="number" placeholder="25" />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowModal(false)} type="button">Cancel</Button>
            <Button type="button" onClick={() => setShowModal(false)}>Create Plan</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
