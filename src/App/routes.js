// Central route definitions for react-router-dom v6
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Accounts from "../pages/Accounts";
import AccountStatement from "../pages/AccountStatement";
import Payees from "../pages/Payees";
import PayeeForm from "../pages/PayeeForm";
import Payments from "../pages/Payments";
import PaymentNew from "../pages/PaymentNew";
import PaymentDetail from "../pages/PaymentDetail";
import Approvals from "../pages/Approvals";
import Settings from "../pages/Settings";
import Audit from "../pages/Audit";
import NotFound from "../pages/NotFound";

export default [
  { path: "/", element: Login, protected: false },
  { path: "/dashboard", element: Dashboard, protected: true },
  { path: "/accounts", element: Accounts, protected: true },
  { path: "/accounts/:id/statement", element: AccountStatement, protected: true },
  { path: "/payees", element: Payees, protected: true },
  { path: "/payees/new", element: PayeeForm, protected: true },
  { path: "/payees/:id/edit", element: PayeeForm, protected: true },
  { path: "/payments", element: Payments, protected: true },
  { path: "/payments/new", element: PaymentNew, protected: true },
  { path: "/payments/:id", element: PaymentDetail, protected: true },
  { path: "/approvals", element: Approvals, protected: true },
  { path: "/settings", element: Settings, protected: true },
  { path: "/audit", element: Audit, protected: true },
  { path: "*", element: NotFound, protected: false },
];
