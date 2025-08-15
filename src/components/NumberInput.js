/**
 * Numeric input with min/max, decimals, formatting
 */
import React from "react";
export default function NumberInput({ value, onChange, min, max, step = "0.01", ...props }) {
  const handleChange = (e) => {
    const val = e.target.value;
    if (val === "" || !isNaN(val)) {
      if ((min !== undefined && val < min) || (max !== undefined && val > max)) return;
      onChange(val);
    }
  };
  return (
    <input
      type="number"
      value={value}
      onChange={handleChange}
      min={min}
      max={max}
      step={step}
      {...props}
    />
  );
}
