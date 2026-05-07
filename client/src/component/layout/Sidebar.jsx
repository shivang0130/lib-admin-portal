import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  FaThLarge,
  FaCalendarAlt,
  FaFileInvoice,
  FaChevronDown,
} from "react-icons/fa";
import { HiOfficeBuilding } from "react-icons/hi";
import { MdKingBed, MdLogout } from "react-icons/md";
import { FaGear, FaUserShield } from "react-icons/fa6";
import { RiAdminLine } from "react-icons/ri";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";

import axiosInstance from "../../api/axiosInstance";
import { logout } from "../../reducer/authReducer/authReducer"; // 👈 adjust path if needed

const NAV_ITEMS = [
  { label: "Dashboard", icon: <FaThLarge />, path: "/dashboard" },
  { label: "Employee", icon: <HiOfficeBuilding />, path: "/employee" },
  { label: "Calendar", icon: <FaCalendarAlt />, path: "/calendar" },
  { label: "Units", icon: <MdKingBed />, path: "/units" },
  { label: "Invoices", icon: <FaFileInvoice />, path: "/invoices" },
  {
    label: "Settings",
    icon: <FaGear />,
    children: [
      { label: "Roles", icon: <RiAdminLine />, path: "/settings/roles" },
      { label: "Permission", icon: <FaUserShield />, path: "/settings/permission" },
    ],
  },
];

const Sidebar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const toggleMenu = (label) => {
    setOpenMenu(openMenu === label ? null : label);
  };

  useEffect(() => {
    if (location.pathname.startsWith("/settings")) {
      setOpenMenu("Settings");
    }
  }, [location.pathname]);

  /* ================= LOGOUT ================= */
  const handleLogout = async () => {
    try {
      // OPTIONAL: backend logout
      // await axiosInstance.post("/auth/logout");

    } catch (err) {
      console.warn("Logout API failed");
    }

    // 🔥 Clear token (IMPORTANT: match your login key)
    localStorage.removeItem("accessToken");

    // 🔥 Clear axios header
    delete axiosInstance.defaults.headers.common["Authorization"];

    // 🔥 Reset Redux auth state
    dispatch(logout());

    // 🔥 Redirect
    navigate("/login", { replace: true });
  };

  return (
    <aside className="group bg-white/90 backdrop-blur-md border-r shadow-md h-screen flex flex-col transition-all duration-500 w-20 hover:w-64">

      {/* ===== Logo ===== */}
      <div className="h-16 flex items-center justify-center border-b relative">
        <img
          src="https://res.cloudinary.com/dmv7mfkig/image/upload/v1763318803/20251117_0013_Library_Hub_Logo_simple_compose_01ka6zkktke3gr4zy9yfxn4shv_1_n48eiz.png"
          alt="Logo"
          className="h-10"
        />
        <span className="absolute left-16 text-lg font-semibold text-gray-800 opacity-0 group-hover:opacity-100 transition">
          Gurukul Library
        </span>
      </div>

      {/* ===== Navigation ===== */}
      <nav className="flex-1 px-3 py-4 space-y-2">
        {NAV_ITEMS.map((item) => {
          if (item.children) {
            const isOpen = openMenu === item.label;

            return (
              <div key={item.label}>
                <button
                  onClick={() => toggleMenu(item.label)}
                  className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-gray-600 hover:bg-indigo-50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{item.icon}</span>
                    <span className="opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 font-medium">
                      {item.label}
                    </span>
                  </div>

                  <FaChevronDown
                    className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                      } opacity-0 group-hover:opacity-100`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-40 mt-2" : "max-h-0"
                    }`}
                >
                  <div className="ml-2 border-l border-gray-200 pl-2 space-y-1">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.label}
                        to={child.path}
                        className={({ isActive }) =>
                          `flex items-center gap-2 px-2 py-2 rounded-lg text-sm transition-all ${isActive
                            ? "bg-indigo-500 text-white shadow"
                            : "text-gray-600 hover:bg-indigo-50"
                          }`
                        }
                      >
                        <span className="text-base">{child.icon}</span>
                        <span className="whitespace-nowrap font-medium opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                          {child.label}
                        </span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            );
          }

          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${isActive
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-indigo-50"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span className="whitespace-nowrap font-medium opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </nav>

      {/* ===== Logout ===== */}
      <div className="border-t p-2">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all w-full
               text-red-500 hover:bg-red-50"
        >
          {/* Icon (always visible like others) */}
          <span className="text-lg">
            <MdLogout />
          </span>

          {/* Text (only visible on expand) */}
          <span className="
      whitespace-nowrap font-medium
      opacity-0 -translate-x-2
      transition-all duration-300
      group-hover:opacity-100 group-hover:translate-x-0
    ">
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;