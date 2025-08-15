/**
 * Mock API over localStorage with setTimeout for simulated network delay.
 * IMPORTANT: Replace with real API calls when backend is available.
 */

function delay(ms = 500) {
  return new Promise(res => setTimeout(res, ms));
}

/* ---------------- AUTH ---------------- */

export async function login(userId, groupId) {
  await delay();
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(
    u => u.userId.toLowerCase() === userId.toLowerCase() && u.groupId === groupId
  );
  if (!user) throw new Error("Invalid credentials");
  return user; // shape: { userId, groupId, roles[] }
}

export async function logout() {
  await delay();
  // Normally you'd clear tokens/session — here nothing to do
  return true;
}

/* ---------------- ACCOUNTS ---------------- */

export async function listAccounts() {
  await delay();
  return JSON.parse(localStorage.getItem("accounts")) || [];
}

export async function getStatement(accountId, { from, to }) {
  await delay();
  const allStatements = JSON.parse(localStorage.getItem("statements") || "{}");
  let txns = allStatements[accountId] || [];
  if (from) {
    const fromDate = new Date(from);
    txns = txns.filter(t => new Date(t.date) >= fromDate);
  }
  if (to) {
    const toDate = new Date(to);
    txns = txns.filter(t => new Date(t.date) <= toDate);
  }
  return txns;
}

/* ---------------- PAYEES ---------------- */

export async function listPayees() {
  await delay();
  return JSON.parse(localStorage.getItem("payees")) || [];
}

export async function getPayee(id) {
  await delay();
  const payees = JSON.parse(localStorage.getItem("payees")) || [];
  return payees.find(p => p.id === id) || null;
}

export async function createPayee(payee) {
  await delay();
  const payees = JSON.parse(localStorage.getItem("payees")) || [];
  const newPayee = { ...payee, id: "payee-" + Date.now(), lastUsed: null };
  payees.push(newPayee);
  localStorage.setItem("payees", JSON.stringify(payees));
  return newPayee;
}

export async function updatePayee(id, updates) {
  await delay();
  const payees = JSON.parse(localStorage.getItem("payees")) || [];
  const idx = payees.findIndex(p => p.id === id);
  if (idx === -1) throw new Error("Payee not found");
  payees[idx] = { ...payees[idx], ...updates };
  localStorage.setItem("payees", JSON.stringify(payees));
  return payees[idx];
}

export async function removePayee(id) {
  await delay();
  let payees = JSON.parse(localStorage.getItem("payees")) || [];
  payees = payees.filter(p => p.id !== id);
  localStorage.setItem("payees", JSON.stringify(payees));
  return true;
}

/* ---------------- PAYMENTS ---------------- */

export async function listPayments() {
  await delay();
  return JSON.parse(localStorage.getItem("payments")) || [];
}

export async function getPaymentDetail(id) {
  await delay();
  const payments = JSON.parse(localStorage.getItem("payments")) || [];
  return payments.find(p => p.id === id) || null;
}

/* ---------------- APPROVALS ---------------- */

export async function getApprovalInbox() {
  await delay();
  const payments = JSON.parse(localStorage.getItem("payments")) || [];
  // Example filter: only Submitted and L1 Approved
  return payments.filter(
    p => p.status === "Submitted" || p.status === "L1 Approved"
  );
}

export async function approvePayment(id) {
  await delay();
  const payments = JSON.parse(localStorage.getItem("payments")) || [];
  const idx = payments.findIndex(p => p.id === id);
  if (idx === -1) throw new Error("Payment not found");

  if (payments[idx].status === "Submitted") {
    payments[idx].status = "L1 Approved";
  } else if (payments[idx].status === "L1 Approved") {
    payments[idx].status = "L2 Approved";
  }
  payments[idx].timeline = [
    ...(payments[idx].timeline || []),
    { label: "Approved", date: new Date().toISOString() }
  ];
  localStorage.setItem("payments", JSON.stringify(payments));
  return payments[idx];
}

export async function rejectPayment(id, reason) {
  await delay();
  const payments = JSON.parse(localStorage.getItem("payments")) || [];
  const idx = payments.findIndex(p => p.id === id);
  if (idx === -1) throw new Error("Payment not found");

  payments[idx].status = "Rejected";
  payments[idx].rejectionReason = reason;
  payments[idx].timeline = [
    ...(payments[idx].timeline || []),
    { label: "Rejected", date: new Date().toISOString() }
  ];
  localStorage.setItem("payments", JSON.stringify(payments));
  return payments[idx];
}

/* ---------------- AUDIT ---------------- */

export async function listAudit() {
  await delay();
  return JSON.parse(localStorage.getItem("audit")) || [];
}
