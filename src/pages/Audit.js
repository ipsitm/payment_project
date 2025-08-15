import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DataTable from "../components/DataTable";
import { listAudit } from "../App/mockApi";

export default function Audit() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await listAudit();
    setLogs(data);
  }

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="page">
        <h1>Audit Log</h1>
        <DataTable
          columns={[
            { key: "actor", label: "Actor" },
            { key: "action", label: "Action" },
            { key: "entity", label: "Entity" },
            { key: "at", label: "At" }
          ]}
          data={logs}
        />
      </div>
    </>
  );
}
