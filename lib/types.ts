export type UserRole = "super_admin" | "company_admin" | "dispatcher" | "manager" | "driver" | "customer";

export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  companyId?: string;
  phone?: string;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Company {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  logo?: string;
  licenseKey: string;
  licenseExpiry: string;
  subscriptionPlan: "starter" | "professional" | "enterprise";
  subscriptionStatus: "active" | "suspended" | "expired" | "trial";
  maxUsers: number;
  maxTrucks: number;
  maxStorageGB: number;
  isActive: boolean;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  tier: "starter" | "professional" | "enterprise";
  priceMonthly: number;
  priceYearly: number;
  maxUsers: number;
  maxTrucks: number;
  maxStorageGB: number;
  features: string[];
  isActive: boolean;
  createdAt: string;
}

export interface LicenseKey {
  id: string;
  key: string;
  companyId?: string;
  planId: string;
  expiryDate: string;
  maxUsers: number;
  maxTrucks: number;
  maxStorageGB: number;
  isActivated: boolean;
  activatedAt?: string;
  createdAt: string;
}

export interface Truck {
  id: string;
  companyId: string;
  unitNumber: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  licensePlate: string;
  status: "available" | "in_transit" | "maintenance" | "out_of_service";
  assignedDriverId?: string;
  fuelType: "diesel" | "gasoline" | "electric" | "hybrid";
  mileage: number;
  lastMaintenanceDate?: string;
  nextMaintenanceDate?: string;
  insuranceExpiry: string;
  registrationExpiry: string;
  createdAt: string;
  updatedAt: string;
}

export interface Trailer {
  id: string;
  companyId: string;
  unitNumber: string;
  type: "dry_van" | "flatbed" | "reefer" | "tanker" | "step_deck";
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  status: "available" | "in_use" | "maintenance" | "out_of_service";
  createdAt: string;
  updatedAt: string;
}

export interface Driver {
  id: string;
  companyId: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  licenseNumber: string;
  licenseExpiry: string;
  licenseClass: string;
  status: "available" | "on_duty" | "off_duty" | "on_leave";
  assignedTruckId?: string;
  hireDate: string;
  payRate: number;
  payType: "per_mile" | "per_hour" | "per_load" | "salary";
  emergencyContact: string;
  emergencyPhone: string;
  createdAt: string;
  updatedAt: string;
}

export interface Load {
  id: string;
  companyId: string;
  loadNumber: string;
  customerId?: string;
  status: "pending" | "assigned" | "dispatched" | "in_transit" | "delivered" | "cancelled";
  pickupLocation: Address;
  deliveryLocation: Address;
  pickupDate: string;
  deliveryDate: string;
  assignedDriverId?: string;
  assignedTruckId?: string;
  assignedTrailerId?: string;
  commodity: string;
  weight: number;
  rate: number;
  distance: number;
  notes?: string;
  documents: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  lat?: number;
  lng?: number;
}

export interface Invoice {
  id: string;
  companyId: string;
  invoiceNumber: string;
  customerId: string;
  loadId: string;
  amount: number;
  tax: number;
  totalAmount: number;
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled";
  dueDate: string;
  paidDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Expense {
  id: string;
  companyId: string;
  category: "fuel" | "maintenance" | "insurance" | "tolls" | "permits" | "other";
  amount: number;
  description: string;
  truckId?: string;
  driverId?: string;
  date: string;
  receiptUrl?: string;
  createdAt: string;
}

export interface DriverSettlement {
  id: string;
  companyId: string;
  driverId: string;
  periodStart: string;
  periodEnd: string;
  totalLoads: number;
  totalMiles: number;
  grossPay: number;
  deductions: number;
  netPay: number;
  status: "pending" | "approved" | "paid";
  paidDate?: string;
  createdAt: string;
}

export interface Shipment {
  id: string;
  companyId: string;
  customerId: string;
  loadId: string;
  trackingNumber: string;
  status: "pending" | "picked_up" | "in_transit" | "out_for_delivery" | "delivered";
  estimatedDelivery: string;
  actualDelivery?: string;
  currentLocation?: Address;
  updates: ShipmentUpdate[];
  createdAt: string;
  updatedAt: string;
}

export interface ShipmentUpdate {
  timestamp: string;
  status: string;
  location: string;
  notes?: string;
}

export interface SupportTicket {
  id: string;
  companyId?: string;
  userId: string;
  subject: string;
  description: string;
  priority: "low" | "medium" | "high" | "urgent";
  status: "open" | "in_progress" | "resolved" | "closed";
  assignedTo?: string;
  messages: TicketMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface TicketMessage {
  id: string;
  userId: string;
  message: string;
  createdAt: string;
}

export interface MaintenanceRecord {
  id: string;
  companyId: string;
  truckId: string;
  type: "scheduled" | "unscheduled" | "emergency";
  description: string;
  cost: number;
  vendor: string;
  date: string;
  nextDueDate?: string;
  nextDueMileage?: number;
  status: "scheduled" | "in_progress" | "completed";
  createdAt: string;
}

export interface FuelRecord {
  id: string;
  companyId: string;
  truckId: string;
  driverId: string;
  gallons: number;
  pricePerGallon: number;
  totalCost: number;
  odometer: number;
  location: string;
  date: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: "info" | "warning" | "success" | "error";
  title: string;
  message: string;
  isRead: boolean;
  link?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalLoads: number;
  activeLoads: number;
  completedLoads: number;
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  activeTrucks: number;
  availableDrivers: number;
  pendingInvoices: number;
}

export interface PlatformStats {
  totalCompanies: number;
  activeSubscriptions: number;
  monthlyRevenue: number;
  totalUsers: number;
  activeLicenses: number;
  ticketsOpen: number;
}
