import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Timeline from "../components/Timeline";
import { getPaymentDetail } from "../App/mockApi";
import { useParams } from "react-router-dom";

export default function PaymentDetail() {
  const { id } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [payment, setPayment] = useState(null);

  useEffect(() => { load(); }, []);
  async function load() {
    const data = await getPaymentDetail(id);
    setPayment(data);
  }

  if (!payment) return null;

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="page">
        <h1>Payment {payment.ref}</h1>
        <div className="detail-cards">
          <div>Payee: {payment.payee}</div>
          <div>Amount: {payment.amount}</div>
          <div>Status: {payment.status}</div>
        </div>
        <Timeline events={payment.timeline} />
      </div>
    </>
  );
}
