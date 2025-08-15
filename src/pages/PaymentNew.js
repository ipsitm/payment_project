import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Stepper from "../components/Stepper";
import FormField from "../components/FormField";
import NumberInput from "../components/NumberInput";
// In real case import more steps & validations

const steps = [
  "Create Payment",
  "Choose Method",
  "Review & Draft",
  "L1 Approval",
  "L2 Approval",
  "Processing"
];

export default function PaymentNew() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState({ payee: "", empId: "", amount: "", currency: "" });

  function next() {
    if (currentStep < steps.length - 1) setCurrentStep(s => s + 1);
  }
  function prev() {
    if (currentStep > 0) setCurrentStep(s => s - 1);
  }

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(true)}/>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)}/>
      <div className="page">
        <h1>New Payment</h1>
        <Stepper steps={steps} currentStep={currentStep} />
        {currentStep === 0 && (
          <div>
            <FormField label="Payee" value={form.payee} onChange={v => setForm({...form, payee: v})} />
            <FormField label="Emp ID" value={form.empId} onChange={v => setForm({...form, empId: v})} />
            <NumberInput value={form.amount} onChange={v => setForm({...form, amount: v})}/>
            <FormField label="Currency" value={form.currency} onChange={v => setForm({...form, currency: v})} />
          </div>
        )}
        {/* TODO: implement rest of steps */}
        <div className="wizard-nav">
          <button disabled={currentStep===0} onClick={prev}>Back</button>
          <button onClick={next}>Next</button>
        </div>
      </div>
    </>
  );
}
