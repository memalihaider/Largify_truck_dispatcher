"use client";

import React from "react";
import { Card, CardContent, CardHeader, PageHeader, Button, Input, Tabs } from "@/components/ui";
import { Settings, Mail, Shield, Globe, CreditCard, Bell } from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = React.useState("general");

  return (
    <div>
      <PageHeader title="Platform Settings" description="Configure global platform settings and integrations" />

      <Tabs
        tabs={[
          { id: "general", label: "General" },
          { id: "email", label: "Email" },
          { id: "payments", label: "Payments" },
          { id: "security", label: "Security" },
          { id: "notifications", label: "Notifications" },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === "general" && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Globe size={20} className="text-blue-600" />
              <div>
                <h3 className="font-semibold text-gray-900">General Settings</h3>
                <p className="text-sm text-gray-500">Basic platform configuration</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Input label="Platform Name" defaultValue="Largify Truck Dispatcher" />
            <Input label="Support Email" defaultValue="support@largify.com" />
            <Input label="Platform URL" defaultValue="https://app.largify.com" />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Default Timezone" defaultValue="America/New_York" />
              <Input label="Default Currency" defaultValue="USD" />
            </div>
            <div className="flex justify-end">
              <Button>Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "email" && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Mail size={20} className="text-blue-600" />
              <div>
                <h3 className="font-semibold text-gray-900">Email Configuration</h3>
                <p className="text-sm text-gray-500">SMTP and email notification settings</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Input label="SMTP Host" placeholder="smtp.example.com" />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="SMTP Port" placeholder="587" />
              <Input label="SMTP Username" placeholder="noreply@largify.com" />
            </div>
            <Input label="SMTP Password" type="password" placeholder="••••••••" />
            <Input label="From Name" defaultValue="Largify Platform" />
            <Input label="From Email" defaultValue="noreply@largify.com" />
            <div className="flex justify-end">
              <Button>Save Email Settings</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "payments" && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <CreditCard size={20} className="text-blue-600" />
              <div>
                <h3 className="font-semibold text-gray-900">Payment Configuration</h3>
                <p className="text-sm text-gray-500">Manual payment and billing settings</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-900">Manual Payment Process</h4>
              <p className="text-sm text-blue-700 mt-1">
                All payments are processed manually. Clients contact the team for payment arrangements including wire transfers, invoicing, and custom billing cycles.
              </p>
            </div>
            <Input label="Payment Contact Email" defaultValue="billing@largify.com" />
            <Input label="Payment Contact Phone" defaultValue="+1 (800) 555-0199" />
            <Input label="Bank Account Name" placeholder="Largify Solutions LLC" />
            <Input label="Bank Routing Number" placeholder="••••••••" />
            <Input label="Bank Account Number" placeholder="••••••••" />
            <div className="flex justify-end">
              <Button>Save Payment Settings</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "security" && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Shield size={20} className="text-blue-600" />
              <div>
                <h3 className="font-semibold text-gray-900">Security & Access Policies</h3>
                <p className="text-sm text-gray-500">Configure platform security settings</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                <p className="text-sm text-gray-500">Require 2FA for all admin accounts</p>
              </div>
              <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow" />
              </div>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <p className="font-medium text-gray-900">Audit Logging</p>
                <p className="text-sm text-gray-500">Log all administrative actions</p>
              </div>
              <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow" />
              </div>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <p className="font-medium text-gray-900">Session Timeout</p>
                <p className="text-sm text-gray-500">Auto-logout after inactivity</p>
              </div>
              <select className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white">
                <option>30 minutes</option>
                <option>1 hour</option>
                <option>2 hours</option>
                <option>4 hours</option>
              </select>
            </div>
            <Input label="Password Minimum Length" type="number" defaultValue="8" />
            <div className="flex justify-end">
              <Button>Save Security Settings</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "notifications" && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Bell size={20} className="text-blue-600" />
              <div>
                <h3 className="font-semibold text-gray-900">Notification Settings</h3>
                <p className="text-sm text-gray-500">Configure system notifications</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "New company registration", desc: "Get notified when a new company registers" },
              { label: "Subscription changes", desc: "Alerts for upgrades, downgrades, and cancellations" },
              { label: "License activations", desc: "Notification when a license key is activated" },
              { label: "Support tickets", desc: "New ticket and escalation alerts" },
              { label: "Payment received", desc: "Confirmation when payments are processed" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">{item.label}</p>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm text-gray-600">
                    <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600" /> Email
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-600">
                    <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600" /> System
                  </label>
                </div>
              </div>
            ))}
            <div className="flex justify-end pt-4">
              <Button>Save Notification Settings</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
