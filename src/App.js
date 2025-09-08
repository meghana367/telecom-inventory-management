import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import TopBar from "./components/TopBar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Suppliers from "./pages/Suppliers";
import Transactions from "./pages/Transactions";
import Alerts from "./pages/Alerts";
import Users from "./pages/Users";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <>
      <TopBar />
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Public landing redirects to dashboard if logged in */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Authenticated pages */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={["Admin", "Manager", "Staff"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Role-based access (Admin, Manager, Staff) per MVP */}
        <Route
          path="/products"
          element={
            <ProtectedRoute roles={["Admin", "Manager", "Staff"]}>
              <Products />
            </ProtectedRoute>
          }
        />
        <Route
          path="/suppliers"
          element={
            <ProtectedRoute roles={["Admin", "Manager"]}>
              <Suppliers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transactions"
          element={
            <ProtectedRoute roles={["Manager", "Staff", "Admin"]}>
              <Transactions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/alerts"
          element={
            <ProtectedRoute roles={["Admin", "Manager", "Staff"]}>
              <Alerts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute roles={["Admin"]}>
              <Users />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}
