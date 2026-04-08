import { useSelector, useDispatch } from "react-redux";
import { FiPlus } from "react-icons/fi";

import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import PortalTitle from "./PortalTitle";

import DashboardRightPanel from "./RightPanel/Dashboard";
import AllEmployee from "./RightPanel/Employee/allEmployee";

import AddEmployeeModal from "./RightPanel/Employee/AddEmployeeModal";
import AddRoleModal from "./RightPanel/Settings/AddRoleModal";
import AllRoles from "./RightPanel/Settings/AllRoles";


const PortalPage = () => {
  const dispatch = useDispatch();
  const {
    activeNav,
    activeTab,
    showAddEmployeeForm,
    showAddRoleModal,
  } = useSelector((state) => state.ui);

  /* FAB DECISION LOGIC */
  const handleFabClick = () => {
    if (activeNav === "Employee" && activeTab === "all") {
      dispatch({ type: "ui/showAddEmployeeForm" });
    }

    if (activeNav === "Settings" && activeTab === "role") {
      dispatch({ type: "ui/showAddRoleModal" });
    }
  };

  const showFab =
    (activeNav === "Employee" && activeTab === "all") ||
    (activeNav === "Settings" && activeTab === "role");

  return (
    <div className="min-h-screen bg-slate-50 flex relative">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <PortalTitle />

        <div className="px-4 sm:px-6 py-6 flex-1">
          {activeNav === "Dashboard" && <DashboardRightPanel />}
          {activeNav === "Employee" && <AllEmployee />}
          {activeNav === "Settings" && <AllRoles />}
        </div>
      </div>

      {/* FLOATING + BUTTON */}
      {showFab && (
        <button
          onClick={handleFabClick}
          className="
            fixed bottom-6 right-6
            h-14 w-14 rounded-full
            bg-blue-600 text-white
            flex items-center justify-center
            shadow-lg hover:bg-blue-700 transition z-50
          "
        >
          <FiPlus size={22} />
        </button>
      )}

      {/* MODALS */}
      {showAddEmployeeForm && <AddEmployeeModal />}
      {showAddRoleModal && <AddRoleModal />}
    </div>
  );
};

export default PortalPage;
