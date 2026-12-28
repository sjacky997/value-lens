import { lazy } from "react";
import { Route, Routes } from "react-router-dom";

import Layout from "./components/Layout.jsx";

const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const CompanyDashboard = lazy(() => import("./pages/CompanyDashboard.jsx"));
const Financials = lazy(() => import("./pages/Financials.jsx"));
const Market = lazy(() => import("./pages/Market.jsx"));
const Settings = lazy(() => import("./pages/Settings.jsx"));
const AdminStub = lazy(() => import("./pages/AdminStub.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/company/:ticker" element={<CompanyDashboard />} />
        <Route path="/company/:ticker/financials" element={<Financials />} />
        <Route path="/market" element={<Market />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/admin" element={<AdminStub />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
