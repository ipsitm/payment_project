/**
 * Alert/toast for success, error, info messages. Stacks top-right.
 * - Use for global toasts and inline form feedback.
 * - Color classes: .alert-success, .alert-error, .alert-info, .alert-warn
 */
import React from "react";
export default function Alert({ type = "info", message, onClose }) {
  return (
    <div className={`alert alert-${type}`}>
      <span>{message}</span>
      {onClose && <button className="alert-close" onClick={onClose}>&times;</button>}
    </div>
  );
}
