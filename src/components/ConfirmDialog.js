/**
 * Confirmation dialog with reason input (for Approvals reject cases)
 */
import React, { useState } from "react";
import Modal from "./Modal";

export default function ConfirmDialog({ open, onClose, onConfirm, title, confirmLabel = "Confirm", requireReason = false }) {
  const [reason, setReason] = useState("");
  const handleConfirm = () => {
    if (requireReason && reason.trim().length < 5) return;
    onConfirm(reason);
    setReason("");
  };
  return (
    <Modal open={open} onClose={onClose}>
      <h3>{title}</h3>
      {requireReason && (
        <textarea
          placeholder="Enter reason (min 5 chars)"
          value={reason}
          onChange={e => setReason(e.target.value)}
        />
      )}
      <div className="modal-actions">
        <button onClick={onClose}>Cancel</button>
        <button onClick={handleConfirm}>{confirmLabel}</button>
      </div>
    </Modal>
  );
}
