"use client";

import React, { useState } from "react";
import { Card, CardContent, PageHeader, Badge, DataTable, Button, Tabs } from "@/components/ui";
import { getStatusColor } from "@/lib/utils";
import { HelpCircle, MessageSquare } from "lucide-react";

const tickets = [
  { id: "T-1001", subject: "Cannot generate invoices", company: "Express Freight LLC", user: "John Miller", priority: "high", status: "open", createdAt: "2026-03-11", messages: 3 },
  { id: "T-1002", subject: "GPS tracking not updating", company: "Roadway Express", user: "Sarah Chen", priority: "medium", status: "in_progress", createdAt: "2026-03-10", messages: 5 },
  { id: "T-1003", subject: "Need to increase truck limit", company: "Pacific Freight", user: "Mike Johnson", priority: "low", status: "open", createdAt: "2026-03-09", messages: 2 },
  { id: "T-1004", subject: "Driver app crashes on login", company: "Mountain Trucking", user: "Lisa Park", priority: "high", status: "in_progress", createdAt: "2026-03-08", messages: 8 },
  { id: "T-1005", subject: "Billing discrepancy issue", company: "Eagle Transport", user: "Tom Davis", priority: "medium", status: "resolved", createdAt: "2026-03-06", messages: 6 },
  { id: "T-1006", subject: "Request white-label setup", company: "Horizon Freight", user: "Amy Wright", priority: "low", status: "closed", createdAt: "2026-03-03", messages: 4 },
];

export default function TicketsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredTickets = activeTab === "all" ? tickets : tickets.filter((t) => t.status === activeTab);

  return (
    <div>
      <PageHeader title="Support Tickets" description="Manage support tickets from companies across the platform" />

      <Tabs
        tabs={[
          { id: "all", label: "All Tickets", count: tickets.length },
          { id: "open", label: "Open", count: tickets.filter((t) => t.status === "open").length },
          { id: "in_progress", label: "In Progress", count: tickets.filter((t) => t.status === "in_progress").length },
          { id: "resolved", label: "Resolved", count: tickets.filter((t) => t.status === "resolved").length },
          { id: "closed", label: "Closed", count: tickets.filter((t) => t.status === "closed").length },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      <Card>
        <CardContent className="p-0">
          <DataTable
            columns={[
              {
                header: "Ticket",
                accessor: (row) => (
                  <div>
                    <p className="font-medium text-gray-900">{row.subject as string}</p>
                    <p className="text-xs text-gray-500">{row.id as string} · {row.company as string}</p>
                  </div>
                ),
              },
              {
                header: "Submitted By",
                accessor: (row) => <span className="text-sm">{row.user as string}</span>,
              },
              {
                header: "Priority",
                accessor: (row) => {
                  const p = row.priority as string;
                  return (
                    <Badge className={p === "high" ? "bg-red-100 text-red-700" : p === "medium" ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-700"}>
                      {p}
                    </Badge>
                  );
                },
              },
              {
                header: "Status",
                accessor: (row) => (
                  <Badge className={getStatusColor(row.status as string)}>
                    {(row.status as string).replace("_", " ")}
                  </Badge>
                ),
              },
              {
                header: "Messages",
                accessor: (row) => (
                  <div className="flex items-center gap-1 text-gray-500">
                    <MessageSquare size={14} /> {row.messages as number}
                  </div>
                ),
              },
              {
                header: "Date",
                accessor: (row) => <span className="text-sm text-gray-500">{row.createdAt as string}</span>,
              },
            ]}
            data={filteredTickets as unknown as Record<string, unknown>[]}
            emptyMessage="No tickets found"
          />
        </CardContent>
      </Card>
    </div>
  );
}
