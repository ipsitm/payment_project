/**
 * Status badge — color‑coded pill for statuses like Draft, Submitted, Approved, etc.
 * Map type/status → theme color classes
 */
import React from "react";

const statusColors = {
  Draft: "secondary",
  Submitted: "primary",
  "L1 Approved": "info",
  "L2 Approved": "info",
  Processing: "warn pulse",
  Success: "success",
  Failed: "danger",
  Rejected: "danger"
};

export default function Badge({ status }) {
  const type = statusColors[status] || "secondary";
  return <span className={`badge badge-${type}`}>{status}</span>;
}
