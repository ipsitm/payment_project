import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DataTable from "../components/DataTable";
import { listAccounts } from "../App/mockApi";

export default function Accounts() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);
  async function load() {
    const data = await listAccounts();
    setAccounts(data);
    setLoading(false);
  }

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="page">
        <h1>Accounts</h1>
        <DataTable
          columns={[
            { key: "number", label: "Account No" },
            { key: "title", label: "Title" },
            { key: "currency", label: "Currency" },
            { key: "currentBalance", label: "Current Balance" },
            { key: "availableBalance", label: "Available Balance" },
          ]}
          data={accounts}
          loading={loading}
        />
      </div>
    </>
  );
}
