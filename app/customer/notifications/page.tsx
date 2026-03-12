"use client";

import React, { useState } from "react";
import { Card, CardContent, PageHeader, Badge, Button, StatCard } from "@/components/ui";
import { Bell, Package, FileText, AlertTriangle, CheckCircle, Info, Truck, X, Check, MailOpen } from "lucide-react";

interface Notification {
  id: string;
  type: "shipment" | "invoice" | "system" | "alert";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  link?: string;
}

const initialNotifications: Notification[] = [
  { id: "1", type: "shipment", title: "Shipment In Transit", message: "Your shipment SHP-2025-0089 has been picked up and is now in transit from Dallas, TX to Houston, TX.", timestamp: "2 hours ago", read: false },
  { id: "2", type: "invoice", title: "New Invoice Generated", message: "Invoice INV-2025-0052 for $1,998.00 has been generated for shipment SHP-2025-0088. Payment is due by Feb 19, 2025.", timestamp: "5 hours ago", read: false },
  { id: "3", type: "shipment", title: "Shipment Delivered", message: "Your shipment SHP-2025-0087 has been successfully delivered to Miami, FL. Proof of delivery is available in your documents.", timestamp: "1 day ago", read: false },
  { id: "4", type: "alert", title: "Invoice Overdue", message: "Invoice INV-2025-0051 for $4,050.00 is overdue. Please contact billing@largify.com to arrange payment.", timestamp: "2 days ago", read: false },
  { id: "5", type: "system", title: "New Feature: Real-Time Tracking", message: "You can now track your shipments in real-time! Visit the Track Shipment page to see live location updates.", timestamp: "3 days ago", read: true },
  { id: "6", type: "shipment", title: "Driver Assigned", message: "Driver Marcus Thompson has been assigned to your shipment SHP-2025-0089. Estimated pickup: Jan 22, 2025.", timestamp: "3 days ago", read: true },
  { id: "7", type: "invoice", title: "Payment Received", message: "Payment of $4,428.00 for invoice INV-2025-0050 has been received. Thank you!", timestamp: "5 days ago", read: true },
  { id: "8", type: "system", title: "Scheduled Maintenance", message: "The platform will undergo scheduled maintenance on Jan 25, 2025 from 2:00 AM - 4:00 AM EST. You may experience brief interruptions.", timestamp: "6 days ago", read: true },
  { id: "9", type: "shipment", title: "Shipment Booked", message: "Your delivery request has been confirmed. Shipment SHP-2025-0089 is booked and awaiting driver assignment.", timestamp: "1 week ago", read: true },
  { id: "10", type: "alert", title: "Document Required", message: "Please upload the Bill of Lading for shipment SHP-2025-0082 to ensure smooth processing.", timestamp: "1 week ago", read: true },
];

const typeConfig: Record<string, { icon: React.ReactNode; bg: string; iconColor: string }> = {
  shipment: { icon: <Truck size={18} />, bg: "bg-blue-50", iconColor: "text-blue-500" },
  invoice: { icon: <FileText size={18} />, bg: "bg-emerald-50", iconColor: "text-emerald-500" },
  system: { icon: <Info size={18} />, bg: "bg-purple-50", iconColor: "text-purple-500" },
  alert: { icon: <AlertTriangle size={18} />, bg: "bg-amber-50", iconColor: "text-amber-500" },
};

export default function CustomerNotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState<"all" | "unread" | "shipment" | "invoice" | "system" | "alert">("all");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const filtered = notifications.filter((n) => {
    if (filter === "all") return true;
    if (filter === "unread") return !n.read;
    return n.type === filter;
  });

  const filterTabs = [
    { key: "all", label: "All", count: notifications.length },
    { key: "unread", label: "Unread", count: unreadCount },
    { key: "shipment", label: "Shipments", count: notifications.filter((n) => n.type === "shipment").length },
    { key: "invoice", label: "Invoices", count: notifications.filter((n) => n.type === "invoice").length },
    { key: "alert", label: "Alerts", count: notifications.filter((n) => n.type === "alert").length },
    { key: "system", label: "System", count: notifications.filter((n) => n.type === "system").length },
  ];

  return (
    <div>
      <PageHeader title="Notifications" description="Stay updated on your shipments, invoices, and account activity">
        {unreadCount > 0 && (
          <Button variant="outline" onClick={markAllRead}><MailOpen size={16} className="mr-2" /> Mark All Read</Button>
        )}
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Unread" value={unreadCount.toString()} icon={<Bell size={24} />} change={unreadCount > 0 ? "New notifications" : "All caught up"} changeType={unreadCount > 0 ? "negative" : "positive"} />
        <StatCard title="Shipment Updates" value={notifications.filter((n) => n.type === "shipment").length.toString()} icon={<Package size={24} />} />
        <StatCard title="Invoice Alerts" value={notifications.filter((n) => n.type === "invoice").length.toString()} icon={<FileText size={24} />} />
        <StatCard title="System Messages" value={notifications.filter((n) => n.type === "system").length.toString()} icon={<Info size={24} />} />
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key as typeof filter)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${filter === tab.key ? "bg-blue-600 text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"}`}
          >
            {tab.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${filter === tab.key ? "bg-blue-500 text-blue-100" : "bg-gray-100 text-gray-500"}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <CheckCircle size={40} className="mx-auto mb-3 text-emerald-400" />
              <p className="text-gray-600 font-medium">No notifications</p>
              <p className="text-sm text-gray-400 mt-1">You&apos;re all caught up!</p>
            </CardContent>
          </Card>
        ) : (
          filtered.map((notification) => {
            const config = typeConfig[notification.type];
            return (
              <Card key={notification.id} className={`transition-all hover:shadow-md ${!notification.read ? "border-l-4 border-l-blue-500 bg-blue-50/30" : ""}`}>
                <CardContent className="py-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${config.bg} ${config.iconColor}`}>
                      {config.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className={`text-sm ${!notification.read ? "font-semibold text-gray-900" : "font-medium text-gray-700"}`}>
                              {notification.title}
                            </h4>
                            {!notification.read && <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />}
                          </div>
                          <p className="text-sm text-gray-600 mt-1 leading-relaxed">{notification.message}</p>
                          <p className="text-xs text-gray-400 mt-2">{notification.timestamp}</p>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          {!notification.read && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="p-1.5 rounded-lg hover:bg-blue-100 text-gray-400 hover:text-blue-600 transition-colors"
                              title="Mark as read"
                            >
                              <Check size={15} />
                            </button>
                          )}
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                            title="Delete"
                          >
                            <X size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
