import { useSelector, useDispatch } from "react-redux";
import { FiPlus } from "react-icons/fi";

const TAB_CONFIG = {
  Employee: [
    { key: "all", label: "All Employees" },
    { key: "active", label: "Active" },
    { key: "inactive", label: "Inactive" },
  ],
  Settings: [
    { key: "role", label: "Role" },
    { key: "permissions", label: "Permissions" },
  ],
};

const PortalTitle = () => {
  const dispatch = useDispatch();
  const { activeNav, activeTab } = useSelector((s) => s.ui);
  const tabs = TAB_CONFIG[activeNav];

  if (!tabs) return null;

  return (
    <div className="w-full bg-white border-b border-slate-300">
      <div className="flex items-end text-sm px-6">
        {tabs.map((tab) => {
          const isActive = activeTab
            ? activeTab === tab.key
            : tab.key === tabs[0].key; // default

          return (
            <button
              key={tab.key}
              onClick={() =>
                dispatch({ type: "ui/setActiveTab", payload: tab.key })
              }
              className={`
                px-4 py-2
                ${
                  isActive
                    ? "bg-white border border-b-0 border-slate-300 rounded-t-md font-medium text-slate-800 relative top-px"
                    : "text-slate-500 hover:text-slate-800"
                }
              `}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PortalTitle;
