/**
 * Reusable Card wrapper: light border, shadow, padding, rounded. Theme colors optional.
 * - Use for KPI, panels, details
 */
import React from "react";
export default function Card({ children, className = "", ...props }) {
  return (
    <div className={`card ${className}`} {...props}>
      {children}
    </div>
  );
}
