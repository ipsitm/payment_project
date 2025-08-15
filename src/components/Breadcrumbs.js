/**
 * Breadcrumb navigation (uses react-router v6 location).
 * - Shows current path segments as links.
 * - Accessible nav region (nav/aria-label)
 * - Integrate with routes.js for titles; fallback on segment names
 */

import React from "react";
import { useLocation, Link } from "react-router-dom";

function getBreadcrumbs(location) {
  const pathnames = location.pathname.split("/").filter(x => x);
  let crumbs = [{ name: "Home", path: "/dashboard" }];
  pathnames.forEach((segment, idx) => {
    crumbs.push({
      name: segment.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase()),
      path: "/" + pathnames.slice(0, idx + 1).join("/")
    });
  });
  return crumbs;
}

export default function Breadcrumbs() {
  const location = useLocation();
  const breadcrumbs = getBreadcrumbs(location);

  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ul>
        {breadcrumbs.map((crumb, idx) => (
          <li key={idx}>
            {idx < breadcrumbs.length - 1 ? (
              <Link to={crumb.path}>{crumb.name}</Link>
            ) : (
              <span aria-current="page">{crumb.name}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
