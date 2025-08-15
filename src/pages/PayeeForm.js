import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import FormField from "../components/FormField";
import { createPayee, updatePayee, getPayee } from "../App/mockApi";
import { useNavigate, useParams } from "react-router-dom";

export default function PayeeForm() {
  const { id } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    accountNo: "",
    ifsc: "",
    swift: "",
    bank: "",
    country: ""
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getPayee(id).then(data => setForm(data));
    }
  }, [id]);

  function validate() {
    const errs = {};
    if (!form.name || form.name.length < 3) errs.name = "Name min 3 chars";
    if (!/^\d{10,18}$/.test(form.accountNo)) errs.accountNo = "10–18 digits";
    if (form.country === "IN" && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(form.ifsc)) errs.ifsc = "Invalid IFSC";
    if (form.country && form.country !== "IN" && !/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(form.swift)) errs.swift = "Invalid SWIFT";
    if (!form.bank) errs.bank = "Bank required";
    if (!form.country) errs.country = "Country required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    if (id) await updatePayee(id, form);
    else await createPayee(form);
    navigate("/payees");
  }

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="page">
        <h1>{id ? "Edit" : "New"} Payee</h1>
        <form onSubmit={handleSubmit}>
          <FormField label="Name" value={form.name} onChange={v => setForm({ ...form, name: v })} error={errors.name} />
          <FormField label="Account No" value={form.accountNo} onChange={v => setForm({ ...form, accountNo: v })} error={errors.accountNo} />
          <FormField label="IFSC" value={form.ifsc} onChange={v => setForm({ ...form, ifsc: v })} error={errors.ifsc} />
          <FormField label="SWIFT" value={form.swift} onChange={v => setForm({ ...form, swift: v })} error={errors.swift} />
          <FormField label="Bank" value={form.bank} onChange={v => setForm({ ...form, bank: v })} error={errors.bank} />
          <FormField label="Country" value={form.country} onChange={v => setForm({ ...form, country: v })} error={errors.country} />
          <button type="submit">Save</button>
        </form>
      </div>
    </>
  );
}
