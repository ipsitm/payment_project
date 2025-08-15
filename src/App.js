/**
 * Corporate Banking Portal - Frontend Only (React CRA template)
 * ------------------------------------------------------------
 * README / Quick Start:
 * 1. Ensure you have Node.js (>=16) and npm installed.
 * 2. Create the app using: npx create-react-app corp-banking
 * 3. Replace src/ with the structure & files here.
 * 4. Optionally add Bootstrap 5 CDN to public/index.html <head>.
 * 5. Run: npm start
 *
 * Demo Credentials (seeded in seed.js):
 * admin / CHITE001
 * maker1 / CHITE001
 * check1 / CHITE001
 * check2 / CHITE001
 *
 * Roles:
 *  - ADMIN: all access
 *  - MAKER: initiate payments
 *  - CHECKER_L1: first level approvals
 *  - CHECKER_L2: second level approvals
 *
 * This starter is FRONTEND ONLY.
 * - Mock API & data persistence via localStorage
 * - Replace calls in mockApi.js with real HTTP requests later
 */

import React, { useEffect, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import routes from "./App/routes";
import { initSeedData } from "./App/seed";
import { StoreProvider, StoreContext } from "./App/store";
import { isAuthenticated } from "./auth";

export default function AppWrapper() {
  // Wrap App with StoreProvider & Router
  useEffect(() => {
    initSeedData(); // Seed demo data if empty
  }, []);

  return (
    <StoreProvider>
      <Router>
        <App />
      </Router>
    </StoreProvider>
  );
}

function App() {
  const { state } = useContext(StoreContext);

  return (
    <Routes>
      {routes.map((route) => {
        if (route.protected) {
          // Guard protected routes
          return (
            <Route
              key={route.path}
              path={route.path}
              element={
                isAuthenticated(state.auth)
                  ? <route.element />
                  : <Navigate to="/" replace />
              }
            />
          );
        }
        return <Route key={route.path} path={route.path} element={<route.element />} />;
      })}
    </Routes>
  );
}
