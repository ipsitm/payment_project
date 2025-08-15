// Simple CSV builder for arrays of objects
export function downloadCSV(data, filename) {
  if (!data || !data.length) return;
  const header = Object.keys(data[0]).join(",");
  const rows = data.map(row => Object.values(row).map(v => `"${v}"`).join(","));
  const csv = [header, ...rows].join("\n");
  downloadBlob(filename, csv);
}

// Trigger download
export function downloadBlob(filename, text) {
  const blob = new Blob([text], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function formatCurrency(amount, currency = "INR") {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(amount);
}

export function formatDate(date) {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "short", timeStyle: "short" }).format(new Date(date));
}
