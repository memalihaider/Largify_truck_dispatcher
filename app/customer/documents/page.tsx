"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, Badge, Button, DataTable, PageHeader, StatCard, Input, Select, Modal } from "@/components/ui";
import { FileText, Search, Upload, Download, File, Image, FileCheck, FolderOpen, Eye, Trash2, X } from "lucide-react";

type DocCategory = "bol" | "pod" | "rate_confirmation" | "insurance" | "other";

interface Document {
  id: string;
  name: string;
  category: DocCategory;
  shipmentRef: string | null;
  uploadedDate: string;
  fileSize: string;
  fileType: string;
}

const mockDocuments: Document[] = [
  { id: "1", name: "BOL-SHP-2025-0089.pdf", category: "bol", shipmentRef: "SHP-2025-0089", uploadedDate: "2025-01-22", fileSize: "245 KB", fileType: "PDF" },
  { id: "2", name: "POD-SHP-2025-0087.pdf", category: "pod", shipmentRef: "SHP-2025-0087", uploadedDate: "2025-01-20", fileSize: "1.2 MB", fileType: "PDF" },
  { id: "3", name: "Rate-Confirmation-RC-4582.pdf", category: "rate_confirmation", shipmentRef: "SHP-2025-0089", uploadedDate: "2025-01-18", fileSize: "128 KB", fileType: "PDF" },
  { id: "4", name: "Insurance-Certificate-2025.pdf", category: "insurance", shipmentRef: null, uploadedDate: "2025-01-01", fileSize: "340 KB", fileType: "PDF" },
  { id: "5", name: "BOL-SHP-2025-0085.pdf", category: "bol", shipmentRef: "SHP-2025-0085", uploadedDate: "2025-01-15", fileSize: "198 KB", fileType: "PDF" },
  { id: "6", name: "POD-SHP-2025-0085-photo.jpg", category: "pod", shipmentRef: "SHP-2025-0085", uploadedDate: "2025-01-16", fileSize: "3.1 MB", fileType: "JPG" },
  { id: "7", name: "Rate-Confirmation-RC-4510.pdf", category: "rate_confirmation", shipmentRef: "SHP-2025-0085", uploadedDate: "2025-01-12", fileSize: "115 KB", fileType: "PDF" },
  { id: "8", name: "BOL-SHP-2025-0082.pdf", category: "bol", shipmentRef: "SHP-2025-0082", uploadedDate: "2025-01-10", fileSize: "210 KB", fileType: "PDF" },
];

const categoryLabels: Record<DocCategory, string> = {
  bol: "Bill of Lading",
  pod: "Proof of Delivery",
  rate_confirmation: "Rate Confirmation",
  insurance: "Insurance",
  other: "Other",
};

const categoryColors: Record<DocCategory, string> = {
  bol: "bg-blue-100 text-blue-700",
  pod: "bg-emerald-100 text-emerald-700",
  rate_confirmation: "bg-purple-100 text-purple-700",
  insurance: "bg-amber-100 text-amber-700",
  other: "bg-gray-100 text-gray-600",
};

const categoryIcons: Record<DocCategory, React.ReactNode> = {
  bol: <FileText size={16} />,
  pod: <FileCheck size={16} />,
  rate_confirmation: <File size={16} />,
  insurance: <FileText size={16} />,
  other: <File size={16} />,
};

const columns = [
  {
    key: "name" as const,
    label: "Document",
    render: (v: string, row: Document) => (
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${row.fileType === "JPG" || row.fileType === "PNG" ? "bg-pink-50 text-pink-500" : "bg-blue-50 text-blue-500"}`}>
          {row.fileType === "JPG" || row.fileType === "PNG" ? <Image size={18} /> : <FileText size={18} />}
        </div>
        <div>
          <p className="font-medium text-sm text-gray-900">{v}</p>
          <p className="text-xs text-gray-500">{row.fileSize} · {row.fileType}</p>
        </div>
      </div>
    ),
  },
  { key: "category" as const, label: "Category", render: (v: DocCategory) => <Badge className={categoryColors[v]}>{categoryLabels[v]}</Badge> },
  { key: "shipmentRef" as const, label: "Shipment", render: (v: string | null) => v ? <span className="font-medium text-blue-600">{v}</span> : <span className="text-gray-400">—</span> },
  { key: "uploadedDate" as const, label: "Uploaded" },
];

export default function CustomerDocumentsPage() {
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [showUpload, setShowUpload] = useState(false);

  const filtered = mockDocuments.filter((doc) => {
    const matchSearch = !search || doc.name.toLowerCase().includes(search.toLowerCase()) || (doc.shipmentRef?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchCat = catFilter === "all" || doc.category === catFilter;
    return matchSearch && matchCat;
  });

  const categoryCounts = mockDocuments.reduce((acc, d) => {
    acc[d.category] = (acc[d.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div>
      <PageHeader title="Documents" description="Access your shipping documents, BOLs, and proof of delivery files">
        <Button onClick={() => setShowUpload(true)}><Upload size={16} className="mr-2" /> Upload Document</Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Documents" value={mockDocuments.length.toString()} icon={<FolderOpen size={24} />} />
        <StatCard title="Bills of Lading" value={(categoryCounts.bol || 0).toString()} icon={<FileText size={24} />} />
        <StatCard title="Proof of Delivery" value={(categoryCounts.pod || 0).toString()} icon={<FileCheck size={24} />} />
        <StatCard title="Rate Confirmations" value={(categoryCounts.rate_confirmation || 0).toString()} icon={<File size={24} />} />
      </div>

      {/* Quick Access by Category */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {(Object.keys(categoryLabels) as DocCategory[]).filter(k => k !== "other").map((cat) => (
          <button
            key={cat}
            onClick={() => setCatFilter(catFilter === cat ? "all" : cat)}
            className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all ${catFilter === cat ? "bg-blue-50 border-blue-200 text-blue-700" : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"}`}
          >
            {categoryIcons[cat]}
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input className="pl-9" placeholder="Search documents or shipment..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="w-full sm:w-48">
              <option value="all">All Categories</option>
              {(Object.keys(categoryLabels) as DocCategory[]).map((cat) => (
                <option key={cat} value={cat}>{categoryLabels[cat]}</option>
              ))}
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable
            columns={columns}
            data={filtered}
            actions={(row) => (
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors" title="View"><Eye size={15} /></button>
                <button className="p-1.5 rounded hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors" title="Download"><Download size={15} /></button>
              </div>
            )}
          />
        </CardContent>
      </Card>

      {/* Upload Modal */}
      <Modal isOpen={showUpload} onClose={() => setShowUpload(false)} title="Upload Document">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Document Category</label>
            <Select>
              <option value="">Select category...</option>
              {(Object.keys(categoryLabels) as DocCategory[]).map((cat) => (
                <option key={cat} value={cat}>{categoryLabels[cat]}</option>
              ))}
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Related Shipment (Optional)</label>
            <Input placeholder="e.g., SHP-2025-0089" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">File</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer">
              <Upload size={32} className="mx-auto mb-3 text-gray-400" />
              <p className="text-sm font-medium text-gray-600">Click to upload or drag & drop</p>
              <p className="text-xs text-gray-400 mt-1">PDF, JPG, PNG up to 10MB</p>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowUpload(false)}>Cancel</Button>
            <Button onClick={() => setShowUpload(false)}>Upload Document</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
