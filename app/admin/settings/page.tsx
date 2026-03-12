"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Button, Input, Select, Textarea, Tabs } from "@/components/ui";
import { Save, Building2, CreditCard, Bell, Shield, Key, Upload } from "lucide-react";

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("company");

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Company Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your company profile, billing, and preferences</p>
      </div>

      <Tabs
        tabs={[
          { id: "company", label: "Company Profile" },
          { id: "billing", label: "Billing & License" },
          { id: "notifications", label: "Notifications" },
          { id: "integrations", label: "Integrations" },
          { id: "security", label: "Security" },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="mt-6">
        {activeTab === "company" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Building2 size={20} className="text-blue-600" />
                  <h3 className="font-semibold text-gray-900">Company Information</h3>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Company Name" defaultValue="Acme Trucking LLC" />
                  <Input label="DBA (Doing Business As)" placeholder="Trade name (optional)" />
                  <Input label="MC Number" defaultValue="MC-123456" />
                  <Input label="DOT Number" defaultValue="DOT-7890123" />
                  <Input label="EIN / Tax ID" defaultValue="XX-XXXXXXX" />
                  <Input label="Phone" defaultValue="(555) 100-2000" />
                  <Input label="Email" type="email" defaultValue="info@acmetrucking.com" />
                  <Input label="Website" defaultValue="https://acmetrucking.com" />
                </div>
                <Textarea label="Address" defaultValue="1200 Commerce Blvd, Suite 400, Dallas, TX 75201" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Company Logo</h3>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-xl bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-700">AT</div>
                  <div>
                    <Button variant="outline" size="sm"><Upload size={14} className="mr-1" /> Upload Logo</Button>
                    <p className="text-xs text-gray-500 mt-2">PNG, JPG up to 2MB. Recommended: 256x256px</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button><Save size={16} className="mr-1" /> Save Changes</Button>
            </div>
          </div>
        )}

        {activeTab === "billing" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CreditCard size={20} className="text-blue-600" />
                  <h3 className="font-semibold text-gray-900">Current Subscription</h3>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-lg font-bold text-gray-900">Professional Plan</p>
                      <p className="text-sm text-gray-500">Rs 15,000/month — Up to 50 trucks, 15 users</p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">Active</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                    <div><span className="text-gray-500">Trucks:</span> <span className="font-medium">7 / 50</span></div>
                    <div><span className="text-gray-500">Users:</span> <span className="font-medium">6 / 15</span></div>
                    <div><span className="text-gray-500">Billing:</span> <span className="font-medium">Monthly</span></div>
                    <div><span className="text-gray-500">Next Due:</span> <span className="font-medium">Feb 15, 2025</span></div>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-800 font-medium">Manual Payment Required</p>
                  <p className="text-sm text-amber-700 mt-1">
                    To renew or upgrade your plan, please contact our billing team at <span className="font-medium">billing@largify.com</span> or call <span className="font-medium">(555) 100-2000</span>. We accept bank transfers, checks, and money orders.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Key size={20} className="text-blue-600" />
                  <h3 className="font-semibold text-gray-900">License Key</h3>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input label="License Key" defaultValue="LRG-PRO-XXXX-XXXX-XXXX" readOnly />
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="text-gray-500">Activated:</span> <span className="font-medium">Jun 15, 2024</span></div>
                  <div><span className="text-gray-500">Expires:</span> <span className="font-medium">Jun 14, 2025</span></div>
                </div>
                <div className="flex gap-3">
                  <Input placeholder="Enter new license key" className="flex-1" />
                  <Button>Activate</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Invoice & Tax Settings</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Default Tax Rate (%)" type="number" defaultValue="8" />
                  <Select label="Currency"><option value="USD">USD — US Dollar</option><option value="CAD">CAD — Canadian Dollar</option></Select>
                  <Input label="Invoice Prefix" defaultValue="INV" />
                  <Select label="Default Payment Terms"><option value="net_30">Net 30</option><option value="net_15">Net 15</option><option value="net_45">Net 45</option><option value="net_60">Net 60</option></Select>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button><Save size={16} className="mr-1" /> Save Changes</Button>
            </div>
          </div>
        )}

        {activeTab === "notifications" && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell size={20} className="text-blue-600" />
                <h3 className="font-semibold text-gray-900">Notification Preferences</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { label: "New load created", desc: "When a new load is added to the system" },
                  { label: "Load status changes", desc: "When loads are dispatched, picked up, or delivered" },
                  { label: "Driver updates", desc: "When drivers send status updates or reports" },
                  { label: "Invoice overdue alerts", desc: "When customer invoices become overdue" },
                  { label: "Maintenance reminders", desc: "Upcoming maintenance and inspection alerts" },
                  { label: "Driver CDL expiry", desc: "Alerts before driver licenses expire" },
                  { label: "Daily summary email", desc: "End-of-day operations summary report" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.label}</p>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <Button><Save size={16} className="mr-1" /> Save Preferences</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "integrations" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">ELD Integration</h3>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Electronic Logging Device</p>
                    <p className="text-sm text-gray-500">Connect your ELD provider for automatic HOS tracking</p>
                  </div>
                  <Button variant="outline">Connect</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Accounting Software</h3>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {["QuickBooks", "Xero", "FreshBooks", "Wave"].map((sw) => (
                    <div key={sw} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-900">{sw}</span>
                      <Button variant="outline" size="sm">Connect</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">GPS Tracking</h3>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">GPS Fleet Tracking</p>
                    <p className="text-sm text-gray-500">Real-time vehicle location tracking integration</p>
                  </div>
                  <Button variant="outline">Configure</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "security" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Shield size={20} className="text-blue-600" />
                  <h3 className="font-semibold text-gray-900">Security Settings</h3>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { label: "Two-Factor Authentication", desc: "Require 2FA for all admin users", defaultOn: true },
                    { label: "Session Timeout", desc: "Auto-logout after 30 minutes of inactivity", defaultOn: true },
                    { label: "IP Whitelisting", desc: "Restrict access to specific IP addresses", defaultOn: false },
                    { label: "Audit Logging", desc: "Track all user actions for compliance", defaultOn: true },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.label}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={item.defaultOn} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Change Password</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input label="Current Password" type="password" placeholder="Enter current password" />
                <Input label="New Password" type="password" placeholder="Enter new password" />
                <Input label="Confirm Password" type="password" placeholder="Confirm new password" />
                <Button>Update Password</Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
