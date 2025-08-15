import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DataTable from "../components/DataTable";
import Badge from "../components/Badge";
import { listPayments } from "../App/mockApi";
import { useNavigate } from "react-router-dom";

export default function Payments() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => { load(); }, []);

  async function load() {
    const data = await listPayments();
    setPayments(data);
    setLoading(false);
  }

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="page">
        <h1>Payments</h1>
        <DataTable
          columns={[
            { key: "ref", label: "Reference" },
            { key: "payee", label: "Payee" },
            { key: "method", label: "Method" },
            { key: "amount", label: "Amount" },
            { key: "status", label: "Status", render: row => <Badge status={row.status} /> }
          ]}
          data={payments}
          loading={loading}
          onRowClick={row => navigate(`/payments/${row.id}`)}
        />
      </div>
    </>
  );
}
