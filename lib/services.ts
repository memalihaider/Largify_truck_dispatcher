import { 
  collection, doc, addDoc, updateDoc, deleteDoc, getDoc, getDocs, 
  query, where, orderBy, Timestamp, setDoc 
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { v4 as uuidv4 } from "uuid";
import { 
  Company, LicenseKey, SubscriptionPlan, Truck, Trailer, Driver, 
  Load, Invoice, Expense, DriverSettlement, Shipment, SupportTicket, 
  MaintenanceRecord, FuelRecord, Notification 
} from "@/lib/types";

// ─── Helpers ────────────────────────────────────────────
function generateLicenseKey(): string {
  const segments = [];
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  for (let s = 0; s < 4; s++) {
    let seg = "";
    for (let i = 0; i < 5; i++) {
      seg += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    segments.push(seg);
  }
  return segments.join("-");
}

function generateLoadNumber(): string {
  return "LD-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase();
}

function generateInvoiceNumber(): string {
  return "INV-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase();
}

function generateTrackingNumber(): string {
  return "TRK-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
}

// ─── Subscription Plans ─────────────────────────────────
export async function createSubscriptionPlan(plan: Omit<SubscriptionPlan, "id" | "createdAt">) {
  const ref = await addDoc(collection(db, "subscriptionPlans"), {
    ...plan,
    createdAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
  const snap = await getDocs(collection(db, "subscriptionPlans"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as SubscriptionPlan));
}

export async function updateSubscriptionPlan(id: string, data: Partial<SubscriptionPlan>) {
  await updateDoc(doc(db, "subscriptionPlans", id), data);
}

// ─── License Keys ───────────────────────────────────────
export async function createLicenseKey(planId: string, maxUsers: number, maxTrucks: number, maxStorageGB: number, expiryDate: string): Promise<string> {
  const key = generateLicenseKey();
  const id = uuidv4();
  await setDoc(doc(db, "licenseKeys", id), {
    key,
    planId,
    maxUsers,
    maxTrucks,
    maxStorageGB,
    expiryDate,
    isActivated: false,
    createdAt: new Date().toISOString(),
  });
  return key;
}

export async function getLicenseKeys(): Promise<LicenseKey[]> {
  const snap = await getDocs(collection(db, "licenseKeys"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as LicenseKey));
}

export async function activateLicenseKey(key: string, companyId: string) {
  const q = query(collection(db, "licenseKeys"), where("key", "==", key));
  const snap = await getDocs(q);
  if (snap.empty) throw new Error("Invalid license key");
  const licenseDoc = snap.docs[0];
  const data = licenseDoc.data();
  if (data.isActivated) throw new Error("License key already activated");
  if (new Date(data.expiryDate) < new Date()) throw new Error("License key expired");
  await updateDoc(doc(db, "licenseKeys", licenseDoc.id), {
    isActivated: true,
    companyId,
    activatedAt: new Date().toISOString(),
  });
}

export async function deactivateLicenseKey(id: string) {
  await updateDoc(doc(db, "licenseKeys", id), { isActivated: false });
}

// ─── Companies ──────────────────────────────────────────
export async function createCompany(company: Omit<Company, "id" | "createdAt" | "updatedAt">) {
  const ref = await addDoc(collection(db, "companies"), {
    ...company,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getCompanies(): Promise<Company[]> {
  const snap = await getDocs(collection(db, "companies"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Company));
}

export async function getCompany(id: string): Promise<Company | null> {
  const snap = await getDoc(doc(db, "companies", id));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as Company) : null;
}

export async function updateCompany(id: string, data: Partial<Company>) {
  await updateDoc(doc(db, "companies", id), { ...data, updatedAt: new Date().toISOString() });
}

export async function deleteCompany(id: string) {
  await deleteDoc(doc(db, "companies", id));
}

// ─── Trucks ─────────────────────────────────────────────
export async function createTruck(truck: Omit<Truck, "id" | "createdAt" | "updatedAt">) {
  const ref = await addDoc(collection(db, "trucks"), {
    ...truck,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getTrucks(companyId: string): Promise<Truck[]> {
  const q = query(collection(db, "trucks"), where("companyId", "==", companyId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Truck));
}

export async function updateTruck(id: string, data: Partial<Truck>) {
  await updateDoc(doc(db, "trucks", id), { ...data, updatedAt: new Date().toISOString() });
}

export async function deleteTruck(id: string) {
  await deleteDoc(doc(db, "trucks", id));
}

// ─── Trailers ───────────────────────────────────────────
export async function createTrailer(trailer: Omit<Trailer, "id" | "createdAt" | "updatedAt">) {
  const ref = await addDoc(collection(db, "trailers"), {
    ...trailer,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getTrailers(companyId: string): Promise<Trailer[]> {
  const q = query(collection(db, "trailers"), where("companyId", "==", companyId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Trailer));
}

// ─── Drivers ────────────────────────────────────────────
export async function createDriver(driver: Omit<Driver, "id" | "createdAt" | "updatedAt">) {
  const ref = await addDoc(collection(db, "drivers"), {
    ...driver,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getDrivers(companyId: string): Promise<Driver[]> {
  const q = query(collection(db, "drivers"), where("companyId", "==", companyId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Driver));
}

export async function updateDriver(id: string, data: Partial<Driver>) {
  await updateDoc(doc(db, "drivers", id), { ...data, updatedAt: new Date().toISOString() });
}

export async function deleteDriver(id: string) {
  await deleteDoc(doc(db, "drivers", id));
}

// ─── Loads ──────────────────────────────────────────────
export async function createLoad(load: Omit<Load, "id" | "loadNumber" | "createdAt" | "updatedAt">) {
  const ref = await addDoc(collection(db, "loads"), {
    ...load,
    loadNumber: generateLoadNumber(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getLoads(companyId: string): Promise<Load[]> {
  const q = query(collection(db, "loads"), where("companyId", "==", companyId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Load));
}

export async function getLoadsByCustomer(customerId: string): Promise<Load[]> {
  const q = query(collection(db, "loads"), where("customerId", "==", customerId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Load));
}

export async function updateLoad(id: string, data: Partial<Load>) {
  await updateDoc(doc(db, "loads", id), { ...data, updatedAt: new Date().toISOString() });
}

// ─── Invoices ───────────────────────────────────────────
export async function createInvoice(invoice: Omit<Invoice, "id" | "invoiceNumber" | "createdAt" | "updatedAt">) {
  const ref = await addDoc(collection(db, "invoices"), {
    ...invoice,
    invoiceNumber: generateInvoiceNumber(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getInvoices(companyId: string): Promise<Invoice[]> {
  const q = query(collection(db, "invoices"), where("companyId", "==", companyId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Invoice));
}

export async function getInvoicesByCustomer(customerId: string): Promise<Invoice[]> {
  const q = query(collection(db, "invoices"), where("customerId", "==", customerId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Invoice));
}

export async function updateInvoice(id: string, data: Partial<Invoice>) {
  await updateDoc(doc(db, "invoices", id), { ...data, updatedAt: new Date().toISOString() });
}

// ─── Expenses ───────────────────────────────────────────
export async function createExpense(expense: Omit<Expense, "id" | "createdAt">) {
  const ref = await addDoc(collection(db, "expenses"), {
    ...expense,
    createdAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getExpenses(companyId: string): Promise<Expense[]> {
  const q = query(collection(db, "expenses"), where("companyId", "==", companyId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Expense));
}

// ─── Driver Settlements ─────────────────────────────────
export async function createSettlement(settlement: Omit<DriverSettlement, "id" | "createdAt">) {
  const ref = await addDoc(collection(db, "driverSettlements"), {
    ...settlement,
    createdAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getSettlements(companyId: string): Promise<DriverSettlement[]> {
  const q = query(collection(db, "driverSettlements"), where("companyId", "==", companyId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as DriverSettlement));
}

// ─── Shipments ──────────────────────────────────────────
export async function createShipment(shipment: Omit<Shipment, "id" | "trackingNumber" | "createdAt" | "updatedAt">) {
  const ref = await addDoc(collection(db, "shipments"), {
    ...shipment,
    trackingNumber: generateTrackingNumber(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getShipments(companyId: string): Promise<Shipment[]> {
  const q = query(collection(db, "shipments"), where("companyId", "==", companyId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Shipment));
}

export async function getShipmentsByCustomer(customerId: string): Promise<Shipment[]> {
  const q = query(collection(db, "shipments"), where("customerId", "==", customerId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Shipment));
}

export async function updateShipment(id: string, data: Partial<Shipment>) {
  await updateDoc(doc(db, "shipments", id), { ...data, updatedAt: new Date().toISOString() });
}

// ─── Support Tickets ────────────────────────────────────
export async function createSupportTicket(ticket: Omit<SupportTicket, "id" | "createdAt" | "updatedAt">) {
  const ref = await addDoc(collection(db, "supportTickets"), {
    ...ticket,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getSupportTickets(): Promise<SupportTicket[]> {
  const snap = await getDocs(collection(db, "supportTickets"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as SupportTicket));
}

export async function getCompanyTickets(companyId: string): Promise<SupportTicket[]> {
  const q = query(collection(db, "supportTickets"), where("companyId", "==", companyId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as SupportTicket));
}

export async function updateSupportTicket(id: string, data: Partial<SupportTicket>) {
  await updateDoc(doc(db, "supportTickets", id), { ...data, updatedAt: new Date().toISOString() });
}

// ─── Maintenance Records ────────────────────────────────
export async function createMaintenanceRecord(record: Omit<MaintenanceRecord, "id" | "createdAt">) {
  const ref = await addDoc(collection(db, "maintenanceRecords"), {
    ...record,
    createdAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getMaintenanceRecords(companyId: string): Promise<MaintenanceRecord[]> {
  const q = query(collection(db, "maintenanceRecords"), where("companyId", "==", companyId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as MaintenanceRecord));
}

// ─── Fuel Records ───────────────────────────────────────
export async function createFuelRecord(record: Omit<FuelRecord, "id" | "createdAt">) {
  const ref = await addDoc(collection(db, "fuelRecords"), {
    ...record,
    createdAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getFuelRecords(companyId: string): Promise<FuelRecord[]> {
  const q = query(collection(db, "fuelRecords"), where("companyId", "==", companyId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as FuelRecord));
}

// ─── Notifications ──────────────────────────────────────
export async function createNotification(notification: Omit<Notification, "id" | "createdAt">) {
  const ref = await addDoc(collection(db, "notifications"), {
    ...notification,
    createdAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getUserNotifications(userId: string): Promise<Notification[]> {
  const q = query(collection(db, "notifications"), where("userId", "==", userId), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Notification));
}

export async function markNotificationRead(id: string) {
  await updateDoc(doc(db, "notifications", id), { isRead: true });
}
