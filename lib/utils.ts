export function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(date: string): string {
  return new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: "bg-emerald-100 text-emerald-800",
    available: "bg-emerald-100 text-emerald-800",
    delivered: "bg-emerald-100 text-emerald-800",
    paid: "bg-emerald-100 text-emerald-800",
    completed: "bg-emerald-100 text-emerald-800",
    resolved: "bg-emerald-100 text-emerald-800",
    in_transit: "bg-blue-100 text-blue-800",
    on_duty: "bg-blue-100 text-blue-800",
    dispatched: "bg-blue-100 text-blue-800",
    in_progress: "bg-blue-100 text-blue-800",
    assigned: "bg-indigo-100 text-indigo-800",
    pending: "bg-amber-100 text-amber-800",
    draft: "bg-gray-100 text-gray-800",
    trial: "bg-violet-100 text-violet-800",
    maintenance: "bg-orange-100 text-orange-800",
    scheduled: "bg-orange-100 text-orange-800",
    suspended: "bg-red-100 text-red-800",
    expired: "bg-red-100 text-red-800",
    cancelled: "bg-red-100 text-red-800",
    overdue: "bg-red-100 text-red-800",
    out_of_service: "bg-red-100 text-red-800",
    off_duty: "bg-gray-100 text-gray-600",
    on_leave: "bg-yellow-100 text-yellow-800",
    open: "bg-blue-100 text-blue-800",
    closed: "bg-gray-100 text-gray-600",
    sent: "bg-blue-100 text-blue-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
