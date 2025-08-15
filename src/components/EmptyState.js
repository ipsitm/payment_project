/**
 * Shown when table/lists are empty
 */
import React from "react";
export default function EmptyState({ message }) {
  return (
    <div className="empty-state">
      <p>{message}</p>
    </div>
  );
}
