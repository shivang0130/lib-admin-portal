//client\src\component\pages\employee\AddEmployeeModal.jsx

import { useDispatch } from "react-redux";
import { FiX } from "react-icons/fi";
import AddEmployee from "./addEmployee";
import { FaUserPlus } from "react-icons/fa";

const AddEmployeeModal = () => {
  const dispatch = useDispatch();

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="
        w-full max-w-6xl
        bg-white rounded-2xl shadow-2xl
        flex flex-col
        max-h-[90vh]
        animate-fadeIn
      ">

        {/* Header */}
        <div className="sticky top-0 z-10 bg-white rounded-t-2xl border-b px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 col-span-12">
            <div className="h-11 w-11 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              <FaUserPlus />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Add Employee
              </h2>
              <p className="text-xs text-slate-500">
                Create a new employee profile
              </p>
            </div>
          </div>

          <button
            onClick={() => dispatch({ type: "ui/hideAddEmployeeForm" })}
            className="
              h-9 w-9 rounded-full
              flex items-center justify-center
              text-slate-500 hover:text-slate-800
              hover:bg-slate-100 transition
            "
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Body (Scrollable) */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <AddEmployee />
        </div>
      </div>
    </div>
  );
};

export default AddEmployeeModal;
