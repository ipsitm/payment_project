import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DateInput from "../components/DateInput";
import DataTable from "../components/DataTable";
import { getStatement } from "../App/mockApi";
import { useParams } from "react-router-dom";
import { downloadCSV } from "../util";

export default function AccountStatement() {
  const { id } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [txns, setTxns] = useState([]);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    const data = await getStatement(id, { from, to });
    setTxns(data);
    setLoading(false);
  }

  function exportCSV() {
    downloadCSV(txns, "statement.csv");
  }

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="page">
        <h1>Account Statement</h1>
        <div className="filters">
          <DateInput value={from} onChange={setFrom} /> &nbsp;
          <DateInput value={to} onChange={setTo} /> &nbsp;
          <button onClick={generate}>Generate</button>
          <button onClick={exportCSV}>Download CSV</button>
          <button onClick={() => window.print()}>Print</button>
        </div>
        <DataTable
          columns={[
            { key: "date", label: "Date" },
            { key: "ref", label: "Reference" },
            { key: "type", label: "Type" },
            { key: "amount", label: "Amount" },
            { key: "balance", label: "Balance" },
          ]}
          data={txns}
          loading={loading}
        />
      </div>
    </>
  );
}
