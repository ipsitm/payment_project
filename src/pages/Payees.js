import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DataTable from "../components/DataTable";
import { listPayees, removePayee } from "../App/mockApi";
import { useNavigate } from "react-router-dom";

export default function Payees() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [payees, setPayees] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => { load(); }, []);

  async function load() {
    const data = await listPayees();
    setPayees(data);
    setLoading(false);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this payee?")) return;
    await removePayee(id);
    load();
  }

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="page">
        <h1>Payees</h1>
        <button onClick={() => navigate("/payees/new")}>Add Payee</button>
        <DataTable
          columns={[
            { key: "name", label: "Name" },
            { key: "accountNo", label: "Account No" },
            { key: "bank", label: "Bank" },
            { key: "country", label: "Country" },
            { key: "lastUsed", label: "Last Used" },
            {
              key: "actions",
              label: "Actions",
              render: (row) => (
                <>
                  <button onClick={() => navigate(`/payees/${row.id}/edit`)}>Edit</button>
                  <button onClick={() => handleDelete(row.id)}>Delete</button>
                </>
              )
            }
          ]}
          data={payees}
          loading={loading}
        />
      </div>
    </>
  );
}
