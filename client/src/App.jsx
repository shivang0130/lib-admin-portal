import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useSelector } from "react-redux";
import { useEffect } from "react";

import "./App.css";

// Pages
import Home from "./component/loginSignupPage/index";
import AppLayout from "./component/layout/AppLayout";
import Dashboard from "./component/pages/dashboard/dashboard";
import AllEmployee from "./component/pages/employee/allEmployee";

// Settings
import Roles from "./component/pages/settings/Roles";
import Permission from "./component/pages/settings/Permission";

/* ================= PROTECTED ROUTE ================= */
const ProtectedRoute = ({ children }) => {
  const { signedIn } = useSelector((state) => state.auth);

  // fallback check (in case Redux resets on refresh)
  const token = localStorage.getItem("accessToken");

  if (!signedIn && !token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

/* ================= PUBLIC ROUTE (BLOCK WHEN LOGGED IN) ================= */
const PublicRoute = ({ children }) => {
  const { signedIn } = useSelector((state) => state.auth);
  const token = localStorage.getItem("accessToken");

  if (signedIn || token) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ===== LOGIN ROUTE ===== */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Home />
            </PublicRoute>
          }
        />

        {/* ===== DEFAULT REDIRECT ===== */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ===== PROTECTED APP ===== */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          {/* Core */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employee" element={<AllEmployee />} />

          {/* Settings */}
          <Route path="/settings">
            <Route index element={<Navigate to="roles" replace />} />
            <Route path="roles" element={<Roles />} />
            <Route path="permission" element={<Permission />} />
          </Route>

          {/* Catch-all inside protected */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>

        {/* ===== GLOBAL FALLBACK ===== */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>

      {/* 🔔 Toast */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
        toastStyle={{
          borderRadius: "14px",
          fontSize: "14px",
        }}
      />
    </BrowserRouter>
  );
}

export default App;