import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./App.css";

import Home from "./component/loginSignupPage/index";
import AppLayout from "./component/layout/AppLayout";
import Dashboard from "./component/pages/dashboard/dashboard";
import AllEmployee from "./component/pages/employee/allEmployee";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Public */}
        <Route path="/" element={<Home />} />

        {/* Protected / App Layout Wrapper */}
        <Route element={<AppLayout />}>

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employee" element={<AllEmployee />} />

        </Route>

      </Routes>

      {/* 🔔 Global Toast Container */}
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
