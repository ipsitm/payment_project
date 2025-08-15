import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import FormField from "../components/FormField";

export default function Settings() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!form.email.includes("@")) errs.email = "Invalid email";
    if (form.password && form.password.length < 6) errs.password = "Weak password";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    alert("Saved!");
  }

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="page">
        <h1>Settings</h1>
        <form onSubmit={handleSubmit}>
          <FormField label="Name" value={form.name} onChange={v => setForm({ ...form, name: v })} />
          <FormField label="Email" value={form.email} onChange={v => setForm({ ...form, email: v })} error={errors.email} />
          <FormField label="Password" type="password" value={form.password} onChange={v => setForm({ ...form, password: v })} error={errors.password} />
          <button type="submit">Save</button>
        </form>
      </div>
    </>
  );
}
