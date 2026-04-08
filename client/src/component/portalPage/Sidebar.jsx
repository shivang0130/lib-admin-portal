// client/src/component/portalPage/Sidebar.jsx

import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import {
  FaThLarge,
  FaCalendarAlt,
  FaFileInvoice,
} from "react-icons/fa";
import { HiOfficeBuilding } from "react-icons/hi";
import { MdKingBed } from "react-icons/md";
import { FaGear } from "react-icons/fa6";
import { GoSidebarExpand, GoSidebarCollapse } from "react-icons/go";

import Logo from "../../assets/react.svg";

const NAV_ITEMS = [
  { label: "Dashboard", icon: <FaThLarge /> },
  { label: "Employee", icon: <HiOfficeBuilding /> },
  { label: "Calendar", icon: <FaCalendarAlt /> },
  { label: "Settings", icon: <FaGear /> },
  { label: "Units", icon: <MdKingBed /> },
  { label: "Invoices", icon: <FaFileInvoice /> },
];

const Sidebar = () => {
  const dispatch = useDispatch();
  const { activeNav, sidebarCollapsed } = useSelector((state) => state.ui);
  const [logoHovered, setLogoHovered] = useState(false);

  const isExpanded = !sidebarCollapsed;

  return (
    <aside
      className={`
        h-screen bg-white/90 backdrop-blur border-r border-slate-200
        transition-all duration-300 z-50

        /* width */
        ${isExpanded ? "w-64" : "w-16"}

        /* mobile overlay */
        fixed top-0 left-0
        ${sidebarCollapsed ? "-translate-x-full" : "translate-x-0"}

        /* desktop layout */
        lg:relative lg:translate-x-0
      `}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 ">
        <div
          className="relative flex items-center gap-3"
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
        >
          <img src={Logo} alt="Logo" className="h-8 w-8 cursor-pointer" />

          {isExpanded && (
            <span className="text-lg font-semibold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Admin Lib
            </span>
          )}

          {!isExpanded && logoHovered && (
            <button
              onClick={() => dispatch({ type: "ui/expandSidebar" })}
              className="absolute -right-6 h-6 w-6 rounded-full bg-white border border-slate-200 shadow-sm
              flex items-center justify-center text-slate-500 hover:text-slate-800"
            >
              <GoSidebarExpand size={14} />
            </button>
          )}
        </div>

        {isExpanded && (
          <button
            onClick={() => dispatch({ type: "ui/collapseSidebar" })}
            className="text-slate-400 hover:text-slate-700"
          >
            <GoSidebarCollapse />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="mt-4 flex flex-col gap-1 px-2">
        {NAV_ITEMS.map((item) => {
          const active = activeNav === item.label;

          return (
            <button
              key={item.label}
              onClick={() =>
                dispatch({ type: "ui/setActiveNav", payload: item.label })
              }
              className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition
                ${
                  active
                    ? "bg-linear-to-r from-blue-50 to-indigo-50 text-blue-600"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`}
            >
              <span className="text-lg">{item.icon}</span>
              {isExpanded && (
                <span className="font-medium whitespace-nowrap">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
