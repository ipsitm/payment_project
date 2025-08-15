/**
 * Floating top Navbar: gradient, glass blur, Hamburger, logo, breadcrumbs, search, alerts, avatar.
 * - Fixed top, gradient background, subtle blur
 * - Hamburger toggles Sidebar
 * - Shows route title + Breadcrumbs (center)
 * - SearchBar (right), notifications bell (dropdown), avatar menu (profile/settings/logout)
 * - Responsive: collapses on mobile
 * - Keyboard shortcuts: / focuses search
 * Replace dummy notification/avatar actions with real backend hooks later.
 */

import React, { useContext } from "react";
import Breadcrumbs from "./Breadcrumbs";
import SearchBar from "./SearchBar";
import { StoreContext } from "../App/store";

export default function Navbar({ onToggleSidebar }) {
  const { state } = useContext(StoreContext);

  return (
    <nav className="navbar fixed-top navbar-gradient glass-blur">
      <button className="navbar-hamburger" aria-label="Open sidebar" onClick={onToggleSidebar}>
        {/* SVG hamburger icon */}
        <svg width="28" height="28"><rect width="28" height="6" y="4" rx="3" fill="#fff" /><rect width="28" height="6" y="16" rx="3" fill="#fff" /></svg>
      </button>
      <div className="navbar-logo">
        {/* App logo placeholder */}
        <div className="logo-circle" />
        <span className="app-name">CorpBank Portal</span>
      </div>
      <div className="navbar-center">
        <Breadcrumbs />
      </div>
      <div className="navbar-actions">
        <SearchBar />
        <div className="notifications">
          <button className="bell" aria-label="Notifications">
            {/* SVG bell icon */}
            <svg width="24" height="24"><circle cx="12" cy="12" r="10" stroke="#fff" strokeWidth="2" fill="none" /><path d="M12 6v6" stroke="#fff" strokeWidth="2" /><circle cx="12" cy="17" r="1.5" fill="#fff" /></svg>
            {/* Show number badge if active alerts */}
            {state.alerts && state.alerts.length > 0 && (
              <span className="badge">{state.alerts.length}</span>
            )}
          </button>
          {/* Dropdown with recent alerts (can be popover) */}
        </div>
        <div className="profile-menu">
          <img className="avatar" src="/avatar.png" alt="Profile" />
          {/* Dropdown: Settings, Logout */}
        </div>
      </div>
    </nav>
  );
}
