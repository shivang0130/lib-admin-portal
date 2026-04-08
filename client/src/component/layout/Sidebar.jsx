//client/src/component/layout/Sidebar.jsx
import { NavLink } from "react-router-dom";
import {
  FaThLarge,
  FaCalendarAlt,
  FaFileInvoice,
} from "react-icons/fa";
import { HiOfficeBuilding } from "react-icons/hi";
import { MdKingBed } from "react-icons/md";
import { FaGear } from "react-icons/fa6";
import { MdLogout } from "react-icons/md";

const NAV_ITEMS = [
  { label: "Dashboard", icon: <FaThLarge />, path: "/dashboard" },
  { label: "Employee", icon: <HiOfficeBuilding />, path: "/employee" },
  { label: "Calendar", icon: <FaCalendarAlt />, path: "/calendar" },
  { label: "Units", icon: <MdKingBed />, path: "/units" },
  { label: "Invoices", icon: <FaFileInvoice />, path: "/invoices" },
  { label: "Settings", icon: <FaGear />, path: "/settings" },
];

const Sidebar = () => {
  return (
    <aside
      className="
        group
        bg-white border-r shadow-sm
        h-screen
        flex flex-col
        overflow-hidden
        transition-all duration-500 ease-in-out
        w-20 hover:w-64
      "
    >
      {/* ===== Logo Section ===== */}
      <div className="h-16 flex items-center justify-center border-b relative">
        <img
          src="https://res.cloudinary.com/dmv7mfkig/image/upload/v1763318803/20251117_0013_Library_Hub_Logo_simple_compose_01ka6zkktke3gr4zy9yfxn4shv_1_n48eiz.png"
          alt="Logo"
          className="h-10 w-auto"
        />

        <span
          className="
            absolute left-16 text-lg font-semibold text-gray-800
            opacity-0 -translate-x-2.5
            transition-all duration-300
            group-hover:opacity-100 group-hover:translate-x-0
          "
        >
          Gurukul Library
        </span>
      </div>

      {/* ===== Navigation ===== */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `
              flex items-center gap-3
              px-3 py-3 rounded-lg
              transition
              ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }
            `
            }
          >
            <span className="text-xl">{item.icon}</span>

            <span
              className="
                whitespace-nowrap font-medium
                opacity-0 -translate-x-2.5
                transition-all duration-300
                group-hover:opacity-100 group-hover:translate-x-0
              "
            >
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* ===== Logout ===== */}
      <div className="border-t p-2">
        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-red-600 hover:bg-red-50 transition">
          <MdLogout size={22} />

          <span
            className="
              whitespace-nowrap font-medium
              opacity-0 -translate-x-2.5
              transition-all duration-300
              group-hover:opacity-100 group-hover:translate-x-0
            "
          >
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
