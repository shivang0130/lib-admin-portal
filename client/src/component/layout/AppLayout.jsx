//client/src/component/layout/AppLayout.jsx

import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
const AppLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Right Content */}
      <div className="flex-1 overflow-y-auto">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
};

export default AppLayout;
