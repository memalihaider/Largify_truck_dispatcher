import { NextResponse } from "next/server";

const API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY!;
const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!;

const SEED_USERS = [
  {
    email: "admin@largifysolutions.com",
    password: "Admin@1234",
    displayName: "Super Admin",
    role: "super_admin",
    companyId: null,
  },
  {
    email: "admin@company.com",
    password: "Test@1234",
    displayName: "Company Admin (Test)",
    role: "company_admin",
    companyId: "demo-company-001",
  },
  {
    email: "dispatcher@company.com",
    password: "Test@1234",
    displayName: "Dispatcher (Test)",
    role: "dispatcher",
    companyId: "demo-company-001",
  },
  {
    email: "customer@example.com",
    password: "Test@1234",
    displayName: "Customer (Test)",
    role: "customer",
    companyId: "demo-company-001",
  },
];

async function createAuthUser(email: string, password: string): Promise<{ uid: string; idToken: string } | { error: string }> {
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    }
  );
  const data = await res.json();
  if (!res.ok) {
    // Check if already exists — try signing in instead
    if (data?.error?.message === "EMAIL_EXISTS") {
      const signInRes = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, returnSecureToken: true }),
        }
      );
      const signInData = await signInRes.json();
      if (signInRes.ok) {
        return { uid: signInData.localId, idToken: signInData.idToken };
      }
      return { error: "EMAIL_EXISTS — skipped (already in Firebase Auth)" };
    }
    return { error: data?.error?.message || "Unknown auth error" };
  }
  return { uid: data.localId, idToken: data.idToken };
}

function toFirestoreFields(obj: Record<string, unknown>): Record<string, unknown> {
  const fields: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === null || v === undefined) continue;
    if (typeof v === "string") fields[k] = { stringValue: v };
    else if (typeof v === "boolean") fields[k] = { booleanValue: v };
    else if (typeof v === "number") fields[k] = { integerValue: String(v) };
  }
  return fields;
}

async function writeFirestoreDoc(collection: string, docId: string, data: Record<string, unknown>, idToken: string): Promise<string> {
  const url = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/${collection}/${docId}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ fields: toFirestoreFields(data) }),
  });
  if (!res.ok) {
    const err = await res.json();
    return `Firestore error: ${err?.error?.message || res.status}`;
  }
  return "ok";
}

export async function GET() {
  const results: { email: string; status: string; uid?: string }[] = [];

  for (const u of SEED_USERS) {
    const authResult = await createAuthUser(u.email, u.password);
    if ("error" in authResult) {
      results.push({ email: u.email, status: authResult.error });
      continue;
    }

    const { uid, idToken } = authResult;
    const now = new Date().toISOString();
    const userDoc: Record<string, unknown> = {
      uid,
      email: u.email,
      displayName: u.displayName,
      role: u.role,
      isActive: true,
      createdAt: now,
      updatedAt: now,
      ...(u.companyId ? { companyId: u.companyId } : {}),
    };

    const writeStatus = await writeFirestoreDoc("users", uid, userDoc, idToken);
    if (writeStatus === "ok") {
      results.push({ email: u.email, status: "created", uid });
    } else {
      // Auth user created but Firestore blocked by security rules
      results.push({ email: u.email, uid, status: `Auth OK, but ${writeStatus}. Update Firestore rules — see response body.` });
    }
  }

  // Seed demo company using the company admin's idToken
  const companyAdminAuth = await createAuthUser("admin@company.com", "Test@1234");
  if (!("error" in companyAdminAuth)) {
    const now = new Date().toISOString();
    const companyDoc: Record<string, unknown> = {
      id: "demo-company-001",
      name: "Demo Logistics Co.",
      email: "admin@company.com",
      phone: "+92-300-0000000",
      address: "123 Main Street",
      city: "Karachi",
      state: "Sindh",
      zip: "75001",
      country: "Pakistan",
      licenseKey: "DEMO-0001-TEST",
      licenseExpiry: "2027-01-01",
      subscriptionPlan: "professional",
      subscriptionStatus: "active",
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };
    const writeStatus = await writeFirestoreDoc("companies", "demo-company-001", companyDoc, companyAdminAuth.idToken);
    results.push({ email: "companies/demo-company-001", status: writeStatus === "ok" ? "created" : `Auth OK, but ${writeStatus}` });
  }

  const allOk = results.every((r) => r.status === "created" || r.status.includes("skipped"));
  const firestoreBlocked = results.some((r) => r.status.includes("PERMISSION_DENIED") || r.status.includes("Firestore error"));

  return NextResponse.json({
    success: allOk,
    results,
    ...(firestoreBlocked ? {
      action_required: "Your Firestore security rules are blocking writes. In the Firebase Console → Firestore Database → Rules, paste these rules and publish:",
      firestore_rules: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /companies/{companyId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}`
    } : {}),
  }, { status: 200 });

}
