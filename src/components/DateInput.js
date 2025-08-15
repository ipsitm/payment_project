/**
 * Simple HTML5 date picker wrapper
 */
import React from "react";
export default function DateInput({ value, onChange, ...props }) {
  return (
    <input
      type="date"
      value={value}
      onChange={e => onChange(e.target.value)}
      {...props}
    />
  );
}
