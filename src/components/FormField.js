/**
 * Generic form field wrapper: label, hint, error
 * Supports input/select/textarea
 */
import React from "react";
export default function FormField({ label, type = "text", value, onChange, error, hint, options, ...props }) {
  return (
    <div className={`form-field ${error ? "has-error" : ""}`}>
      <label>{label}</label>
      {type === "select" ? (
        <select value={value} onChange={e => onChange(e.target.value)} {...props}>
          <option value="">Select...</option>
          {options && options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} {...props} />
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)} {...props} />
      )}
      {hint && <small className="hint">{hint}</small>}
      {error && <small className="error">{error}</small>}
    </div>
  );
}
