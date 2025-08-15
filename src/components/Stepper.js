/**
 * Horizontal stepper for multi‑step flows (e.g., New Payment wizard)
 * Props: steps[] labels, currentStep index
 */
import React from "react";

export default function Stepper({ steps = [], currentStep = 0 }) {
  return (
    <div className="stepper">
      {steps.map((label, idx) => (
        <div key={idx} className={`step ${idx <= currentStep ? "active" : ""}`}>
          <div className="circle">{idx + 1}</div>
          <span className="label">{label}</span>
          {idx < steps.length - 1 && <div className="line" />}
        </div>
      ))}
    </div>
  );
}
