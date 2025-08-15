/**
 * Seeds localStorage with demo data if empty
 */
export function initSeedData() {
  if (localStorage.getItem("users")) return;

  localStorage.setItem("users", JSON.stringify([
    { userId: "admin", groupId: "CHITE001", roles: ["ADMIN", "CHECKER_L1", "CHECKER_L2"] },
    { userId: "maker1", groupId: "CHITE001", roles: ["MAKER"] },
    { userId: "check1", groupId: "CHITE001", roles: ["CHECKER_L1"] },
    { userId: "check2", groupId: "CHITE001", roles: ["CHECKER_L2"] }
  ]));

  localStorage.setItem("accounts", JSON.stringify([
    { id: "acc1", number: "1234567890", title: "Main INR Account", currency: "INR", currentBalance: 1500000, availableBalance: 1400000 },
    { id: "acc2", number: "9876543210", title: "USD Operational", currency: "USD", currentBalance: 250000, availableBalance: 230000 },
    { id: "acc3", number: "5556667778", title: "CNY Trade Account", currency: "CNY", currentBalance: 500000, availableBalance: 480000 }
  ]));

  // Add more: payees, payments, alerts, audit...
}
