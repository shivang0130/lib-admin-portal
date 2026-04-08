//client/src/component/portalPage/RightPanel/Settings/AddRoleModal.jsx

import { useDispatch, useSelector } from "react-redux";
import { FiX } from "react-icons/fi";
import { useEffect, useState } from "react";
import {
  createRole,
  updateRole,
} from "../../../../index/roleIndex/roleIndex";

const ROLE_LEVELS = [
  { value: 1, label: "Country" },
  { value: 2, label: "State" },
  { value: 3, label: "Region" },
  { value: 4, label: "City" },
  { value: 5, label: "Employee" },
];

const AddRoleModal = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.role);
  const { editingRole } = useSelector((state) => state.ui);

  const isEdit = Boolean(editingRole);

  const [name, setName] = useState("");
  const [level, setLevel] = useState("");
  const [description, setDescription] = useState("");

  /* ================= PREFILL FOR EDIT ================= */
  useEffect(() => {
    if (editingRole) {
      setName(editingRole.name || "");
      setLevel(String(editingRole.level));
      setDescription(editingRole.description || "");
    }
  }, [editingRole]);

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !level) return;

    const payload = {
      name: name.trim(),
      level: Number(level),
      description,
    };

    try {
      if (isEdit) {
        await dispatch(
          updateRole({ id: editingRole.id, payload })
        ).unwrap();
      } else {
        await dispatch(createRole(payload)).unwrap();
      }

      dispatch({ type: "ui/hideAddRoleModal" });
      dispatch({ type: "ui/clearEditingRole" });
    } catch (err) {
      console.error("Role save failed:", err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl">

        {/* Header */}
        <div className="px-6 py-4 border-b flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-slate-800">
              {isEdit ? "Edit Role" : "Add Role"}
            </h3>
            <p className="text-xs text-slate-500">
              {isEdit
                ? "Update role details"
                : "Define access level and scope"}
            </p>
          </div>

          <button
            onClick={() => { dispatch({ type: "ui/hideAddRoleModal" }); dispatch({ type: "ui/clearEditingRole" }); }}
            className="h-9 w-9 rounded-full hover:bg-slate-100 flex items-center justify-center"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="label">Role Name *</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Level *</label>
            <select
              className="input"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option value="">Select Level</option>
              {ROLE_LEVELS.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              rows="3"
              className="input resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex justify-end pt-4 border-t">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary disabled:opacity-60"
            >
              {loading
                ? "Saving..."
                : isEdit
                  ? "Update Role"
                  : "Save Role"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRoleModal;
