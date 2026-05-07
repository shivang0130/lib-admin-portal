//client\src\component\pages\settings\AllRoles.jsx

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { fetchRoles, deleteRole } from "../../../index/roleIndex/roleIndex";

const LEVEL_LABEL = {
  1: "Country",
  2: "State",
  3: "Region",
  4: "City",
  5: "Employee",
};

const AllRoles = () => {
  const dispatch = useDispatch();
  const { list, loading } = useSelector(state => state.role);
  
  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (confirm("Delete this role?")) {
      dispatch(deleteRole(id));
    }
  };

  const handleEdit = (role) => {
    dispatch({
      type: "ui/showAddRoleModal",
      payload: role, // 👈 full role object
    });
  };


  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-6 py-4 border-b">
        <h3 className="font-semibold text-slate-800">Roles</h3>
        <p className="text-xs text-slate-500">Manage access hierarchy</p>
      </div>

      {loading ? (
        <div className="p-6 text-sm text-slate-500">Loading roles…</div>
      ) : (
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-6 py-3 text-left">Role</th>
              <th className="px-6 py-3 text-left">Level</th>
              <th className="px-6 py-3 text-left">Description</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {list.map(role => (
              <tr key={role.id} className="border-t hover:bg-slate-50">
                <td className="px-6 py-3 font-medium text-slate-800">
                  {role.name}
                </td>

                <td className="px-6 py-3 text-slate-600">
                  {LEVEL_LABEL[role.level]}
                </td>

                <td className="px-6 py-3 text-slate-500">
                  {role.description || "—"}
                </td>

                <td className="px-6 py-3 text-right space-x-3">
                  <button
                    onClick={() => handleEdit(role)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <FiEdit2 />
                  </button>

                  <button
                    onClick={() => handleDelete(role.id)}
                    className="text-rose-600 hover:text-rose-800"
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}

            {list.length === 0 && (
              <tr>
                <td colSpan="4" className="px-6 py-6 text-center text-slate-500">
                  No roles found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AllRoles;
