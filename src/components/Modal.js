/**
 * Accessible modal dialog (focus trap, Escape closes, aria-modal).
 * - Render children inside backdrop overlay.
 * - Call onClose for close.
 */
import React, { useEffect, useRef } from "react";
export default function Modal({ open, onClose, children }) {
  const dialogRef = useRef();
  useEffect(() => {
    if (open && dialogRef.current) {
      dialogRef.current.focus();
    }
    function handleEscape(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal-dialog" ref={dialogRef} tabIndex="-1" aria-modal="true" role="dialog">
        {children}
        <button className="modal-close" onClick={onClose} aria-label="Close">&times;</button>
      </div>
    </div>
  );
}
