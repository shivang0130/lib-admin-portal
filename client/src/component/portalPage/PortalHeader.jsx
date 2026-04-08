//client/src/component/portalPage/PortalHeader.jsx

import { useDispatch, useSelector } from "react-redux";
import {
  FaThLarge,
  FaCalendarAlt,
  FaFileInvoice,
} from "react-icons/fa";
import { HiOfficeBuilding } from "react-icons/hi";
import { MdKingBed } from "react-icons/md";
import { FiTag } from "react-icons/fi";
import { FaGear } from "react-icons/fa6";

const NAV_ITEMS = [
  { label: "Dashboard", icon: <FaThLarge /> },
  { label: "Employee", icon: <HiOfficeBuilding /> },
  { label: "Calendar", icon: <FaCalendarAlt /> },
  { label: "Settings", icon: <FaGear /> },
  { label: "Units", icon: <MdKingBed /> },
  { label: "Invoices", icon: <FaFileInvoice /> },
];

const PortalHeader = () => {
  const dispatch = useDispatch();
  const { activeNav } = useSelector((state) => state.ui);
  const { user } = useSelector((state) => state.auth);

  const userName = user?.name || "User";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/src/assets/staticImages/loginLibLogo.png"
            alt="Logo"
            className="h-7"
          />
          <span className="font-semibold text-gray-800 text-lg">
            Admin Lib
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              active={activeNav === item.label}
              onClick={() =>
                dispatch({
                  type: "ui/setActiveNav",
                  payload: item.label,
                })
              }
            />
          ))}
        </nav>

        {/* User */}
        <div className="flex items-center gap-3 text-sm">
          <span className="text-green-700 font-medium">{userName}</span>
          <div className="h-8 w-8 rounded-full bg-green-600 text-white flex items-center justify-center font-semibold">
            {userInitial}
          </div>
        </div>

      </div>
    </header>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center gap-1 px-2 pt-1 pb-2 text-xs transition
      ${active ? "text-blue-600" : "text-gray-500 hover:text-gray-800"}
    `}
  >
    <span className="text-base">{icon}</span>
    <span>{label}</span>
    {active && <span className="mt-1 h-0.5 w-6 rounded bg-blue-600" />}
  </button>
);

export default PortalHeader;
