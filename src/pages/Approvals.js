import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DataTable from "../components/DataTable";
import ConfirmDialog from "../components/ConfirmDialog";
import { getApprovalInbox, approvePayment, rejectPayment } from "../App/mockApi";

export default function Approvals() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [confirm, setConfirm] = useState({ open: false, id: null, action: null });

  useEffect(() => { load(); }, []);
  async function load() {
    const data = await getApprovalInbox();
    setTasks(data);
  }
  async function handleConfirm(reason) {
    if (confirm.action === "approve") await approvePayment(confirm.id);
    if (confirm.action === "reject") await rejectPayment(confirm.id, reason);
    setConfirm({ open:false, id:null, action:null });
    load();
  }

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="page">
        <h1>Approvals</h1>
        <DataTable
          columns={[
            { key: "ref", label: "Ref" },
            { key: "payee", label: "Payee" },
            { key: "amount", label: "Amount" },
            { key: "status", label: "Status" },
            { key: "actions", label: "Actions", render: row => (
              <>
                <button onClick={() => setConfirm({ open:true, id:row.id, action:"approve" })}>Approve</button>
                <button onClick={() => setConfirm({ open:true, id:row.id, action:"reject" })}>Reject</button>
              </>
            ) }
          ]}
          data={tasks}
        />
        <ConfirmDialog
          open={confirm.open}
          onClose={() => setConfirm({ open:false, id:null, action:null })}
          onConfirm={handleConfirm}
          requireReason={confirm.action === "reject"}
          title={confirm.action === "approve" ? "Approve Payment?" : "Reject Payment?"}
          confirmLabel={confirm.action === "approve" ? "Approve" : "Reject"}
        />
      </div>
    </>
  );
}
