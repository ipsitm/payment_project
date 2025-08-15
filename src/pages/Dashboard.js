import React, { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import Badge from "../components/Badge";
import { StoreContext } from "../App/store";
import { listAccounts } from "../App/mockApi";

export default function Dashboard() {
  const { state, dispatch } = useContext(StoreContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    async function load() {
      const accounts = await listAccounts();
      dispatch({ type: "SET_ACCOUNTS", payload: accounts });
    }
    load();
  }, [dispatch]);

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="page dashboard">
        <h1>Dashboard</h1>
        <div className="kpis">
          <Card>Total Cash: ₹{state.accounts.reduce((sum, a) => sum + a.currentBalance, 0)}</Card>
          <Card>Pending Approvals: <Badge status="Submitted" /></Card>
        </div>
        {/* Panels for recent payments, approvals, alerts... */}
      </div>
    </>
  );
}
