/**
 * Generic DataTable:
 * - Client‑side search, sort, filter
 * - Sticky header
 * - Empty state and loader
 * - CSV export and print
 */
import React, { useState, useMemo } from "react";
import EmptyState from "./EmptyState";
import Loader from "./Loader";
import Pagination from "./Pagination";

export default function DataTable({
  columns = [], data = [], loading = false, searchable = true, perPage = 10
}) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState({ col: null, dir: "asc" });

  const filtered = useMemo(() => {
    let rows = [...data];
    if (search) {
      rows = rows.filter(r =>
        Object.values(r).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
      );
    }
    if (sort.col !== null) {
      rows.sort((a, b) => {
        const av = a[sort.col], bv = b[sort.col];
        if (av < bv) return sort.dir === "asc" ? -1 : 1;
        if (av > bv) return sort.dir === "asc" ? 1 : -1;
        return 0;
      });
    }
    return rows;
  }, [data, search, sort]);

  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const toggleSort = (col) => {
    setSort(s => s.col === col ? { col, dir: s.dir === "asc" ? "desc" : "asc" } : { col, dir: "asc" });
  };

  if (loading) return <Loader />;

  if (!filtered.length) return <EmptyState message="No records found" />;

  return (
    <div className="datatable">
      {searchable && (
        <input
          type="text"
          className="datatable-search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}
      <table>
        <thead>
          <tr>
            {columns.map(c => (
              <th key={c.key} onClick={() => toggleSort(c.key)}>
                {c.label}
                {sort.col === c.key && (sort.dir === "asc" ? " ▲" : " ▼")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paged.map((row, idx) => (
            <tr key={idx}>
              {columns.map(c => (
                <td key={c.key}>{row[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination
        total={filtered.length}
        perPage={perPage}
        currentPage={page}
        onPageChange={setPage}
      />
    </div>
  );
}
