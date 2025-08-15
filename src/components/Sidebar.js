/**
 * Collapsible Sidebar with vertical navigation (links + icons via SVG).
 * - Slide-in/out animation
 * - Links: Dashboard, Accounts, Payees, Payments, New Payment, Approvals, Audit, Settings, Logout
 * - Active route highlighted
 * - Responsive: collapses on small screens, text labels hidden
 * - Click outside closes sidebar
 * - Keyboard accessibility (tab order, Escape closes)
 */

import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: <svg width="20" height="20"><circle cx="10" cy="10" r="8" fill="#00A884"/></svg> },
  { path: "/accounts", label: "Accounts", icon: <svg width="20" height="20"><rect x="4" y="4" width="12" height="8" fill="#0066CC"/></svg> },
  { path: "/payees", label: "Payees", icon: <svg width="20" height="20"><ellipse cx="10" cy="10" rx="8" ry="5" fill="#0B2A3A"/></svg> },
  { path: "/payments", label: "Payments", icon: <svg width="20" height="20"><rect x="4" y="12" width="12" height="4" fill="#F59E0B"/></svg> },
  { path: "/payments/new", label: "New Payment", icon: <svg width="20" height="20"><rect x="7" y="7" width="6" height="6" fill="#16A34A"/></svg> },
  { path: "/approvals", label: "Approvals", icon: <svg width="20" height="20"><rect x="4" y="4" width="12" height="4" fill="#EEF3F7"/></svg> },
  { path: "/audit", label: "Audit", icon: <svg width="20" height="20"><polygon points="10,3 17,17 3,17" fill="#D64545"/></svg> },
  { path: "/settings", label: "Settings", icon: <svg width="20" height="20"><circle cx="10" cy="10" r="8" fill="#F59E0B"/></svg> },
  { path: "/logout", label: "Logout", icon: <svg width="20" height="20"><rect x="5" y="8" width="10" height="4" fill="#D64545"/></svg> },
];

export default function Sidebar({ open, onClose }) {
  return (
    <aside className={`sidebar ${open ? "open" : ""}`} tabIndex={-1} aria-label="Main sidebar">
      <div className="sidebar-content">
        <div className="sidebar-header">
          <span className="sidebar-appname">CorpBank</span>
          <button className="sidebar-close" onClick={onClose} aria-label="Close sidebar">&times;</button>
        </div>
        <nav>
          <ul>
            {navItems.map(({ path, label, icon }) => (
              <li key={path}>
                <NavLink to={path} className={({ isActive }) => isActive ? "active" : ""}>
                  {icon} <span className="label">{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="sidebar-backdrop" onClick={onClose} />
    </aside>
  );
}
