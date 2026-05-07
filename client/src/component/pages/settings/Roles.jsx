// client/src/component/pages/settings/Roles.jsx

import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiPlus, FiMoreVertical } from "react-icons/fi";
import { fetchRoles, deleteRole } from "../../../index/roleIndex/roleIndex";
import AddRoleModal from "./AddRoleModal";

const LEVEL_LABEL = {
  1: "Country",
  2: "State",
  3: "Region",
  4: "City",
  5: "Employee",
};

const Roles = () => {
  const dispatch = useDispatch();

  const { list, loading } = useSelector((state) => state.role);
  const { showAddRoleModal } = useSelector((state) => state.ui);

  const [search, setSearch] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);

  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  /* ================= FILTER ================= */
  const filteredRoles = useMemo(() => {
    return list.filter((role) =>
      role.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [list, search]);

  /* ================= DELETE ================= */
  const handleDelete = (id) => {
    if (confirm("Delete this role?")) {
      dispatch(deleteRole(id));
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (role) => {
    dispatch({
      type: "ui/showAddRoleModal",
      payload: role,
    });
  };

  return (
    <div className="p-8 bg-white min-h-full">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">
            Roles Management
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Define roles and control access hierarchy across the system.
          </p>
        </div>

        <button
          onClick={() => dispatch({ type: "ui/showAddRoleModal" })}
          className="flex items-center gap-2 
            bg-indigo-600 hover:bg-indigo-700 
            text-white px-5 py-2.5 
            rounded-xl text-sm font-medium 
            shadow-sm hover:shadow-md 
            hover:ring-2 hover:ring-indigo-300 
            transition duration-200"
        >
          <FiPlus size={16} />
          Add Role
        </button>
      </div>

      {/* ================= SEARCH ================= */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search roles..."
          className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 w-full lg:w-1/3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* ================= LOADING ================= */}
      {loading && (
        <p className="text-sm text-slate-500 mb-4">Loading roles...</p>
      )}

      {/* ================= CARD GRID ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredRoles.map((role) => (
          <div
            key={role.id}
            className="bg-indigo-50/40 rounded-2xl border border-indigo-100 shadow-sm hover:shadow-md transition p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-indigo-200 text-indigo-700 font-semibold text-lg">
                  {role.name.charAt(0)}
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800">
                    {role.name}
                  </h4>
                  <p className="text-sm text-slate-500">
                    {LEVEL_LABEL[role.level]}
                  </p>
                </div>
              </div>

              {/* Menu */}
              <div className="relative">
                <button
                  onClick={() =>
                    setOpenMenuId(openMenuId === role.id ? null : role.id)
                  }
                  className="p-2 rounded-full hover:bg-indigo-100 transition"
                >
                  <FiMoreVertical size={18} className="text-slate-500" />
                </button>

                {openMenuId === role.id && (
                  <div className="
                    absolute right-0 mt-2 w-40
                    bg-white rounded-xl shadow-lg border border-slate-200
                    z-20
                  ">
                    <button
                      onClick={() => {
                        setOpenMenuId(null);
                        handleEdit(role);
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-indigo-50 rounded-t-xl"
                    >
                      Edit Role
                    </button>

                    <button
                      onClick={() => {
                        setOpenMenuId(null);
                        handleDelete(role.id);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-b-xl"
                    >
                      Delete Role
                    </button>
                  </div>
                )}
              </div>

            </div>

            {/* Description */}
            <p className="text-sm text-slate-500 mb-4">
              {role.description || "No description provided"}
            </p>

            {/* Footer */}
            <div className="flex justify-between items-center">
              <span className="text-xs px-3 py-1.5 rounded-full bg-indigo-200 text-indigo-800">
                Level {role.level}
              </span>
            </div>

          </div>
        ))}

        {filteredRoles.length === 0 && !loading && (
          <div className="col-span-full text-center text-slate-500 py-10">
            No roles found
          </div>
        )}
      </div>

      {/* ================= MODAL ================= */}
      {showAddRoleModal && <AddRoleModal />}

    </div>
  );
};

export default Roles;