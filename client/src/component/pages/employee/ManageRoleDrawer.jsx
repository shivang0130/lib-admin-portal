// client/src/component/pages/employee/ManageRoleDrawer.jsx

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiX } from "react-icons/fi";
import { fetchRoles } from "../../../index/roleIndex/roleIndex";
import {
  assignEmployeeRole,
  fetchEmployeeScopes,
  removeEmployeeScope
} from "../../../index/employeeIndex/employeeIndex";
import { Country, State, City } from "country-state-city";
import { toast } from "react-toastify";

/* ================= FLOATING SELECT ================= */
const FloatingSelect = ({ label, value, onChange, options }) => {
  const isActive = value && value !== "";

  return (
    <div className="relative">
      <select
        value={value}
        onChange={onChange}
        className="peer w-full px-4 pt-5 pb-2 text-sm bg-white border border-slate-300 rounded-xl outline-none
        focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 transition"
      >
        <option value="" disabled hidden></option>

        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <label
        className={`absolute left-3 px-1 bg-white transition-all duration-200
        ${isActive
          ? "-top-2 text-xs text-indigo-600 font-medium"
          : "top-3.5 text-sm text-slate-400"}
        peer-focus:-top-2 peer-focus:text-xs peer-focus:text-indigo-600 peer-focus:font-medium`}
      >
        {label}
      </label>
    </div>
  );
};

const ManageRoleDrawer = ({ employee, onClose }) => {
  const dispatch = useDispatch();

  const roles = useSelector((state) => state.role.list);
  const scopes = useSelector((state) => state.employee.scopes || []);

  const [selectedRoleId, setSelectedRoleId] = useState("");
  const [selectedRoleLevel, setSelectedRoleLevel] = useState(null);

  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [countryCode, setCountryCode] = useState("");
  const [stateCode, setStateCode] = useState("");
  const [cityName, setCityName] = useState("");

  /* ================= LOAD ROLES ================= */
  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  /* ================= LOAD EMPLOYEE SCOPES ================= */
  useEffect(() => {
    if (employee?.id) {
      dispatch(fetchEmployeeScopes(employee.id));
    }
  }, [employee, dispatch]);

  /* ================= LOAD COUNTRIES ================= */
  useEffect(() => {
    const allCountries = Country.getAllCountries();
    setCountries(
      allCountries.map((c) => ({
        label: c.name,
        value: c.isoCode,
      }))
    );
  }, []);

  /* ================= LOAD STATES ================= */
  useEffect(() => {
    if (!countryCode) {
      setStates([]);
      return;
    }

    const stateList = State.getStatesOfCountry(countryCode);
    setStates(
      stateList.map((s) => ({
        label: s.name,
        value: s.isoCode,
      }))
    );

    setStateCode("");
    setCityName("");
  }, [countryCode]);

  /* ================= LOAD CITIES ================= */
  useEffect(() => {
    if (!countryCode || !stateCode) {
      setCities([]);
      return;
    }

    const cityList = City.getCitiesOfState(countryCode, stateCode);
    setCities(
      cityList.map((c) => ({
        label: c.name,
        value: c.name,
      }))
    );

    setCityName("");
  }, [stateCode, countryCode]);

  /* ================= ROLE CHANGE ================= */
  const handleRoleChange = (e) => {
    const roleId = Number(e.target.value);
    const role = roles.find((r) => r.id === roleId);

    setSelectedRoleId(roleId);
    setSelectedRoleLevel(role?.level || null);

    setCountryCode("");
    setStateCode("");
    setCityName("");
  };

  /* ================= ASSIGN ROLE ================= */
  const handleAddRole = async () => {
    if (!selectedRoleId) {
      toast.warning("Please select a role");
      return;
    }

    try {
      await dispatch(
        assignEmployeeRole({
          employeeId: employee.id,
          payload: {
            role_id: selectedRoleId,
            country_id: countryCode || null,
            state_id: stateCode || null,
            city_id: cityName || null,
          },
        })
      ).unwrap();

      toast.success("Role assigned successfully");

      dispatch(fetchEmployeeScopes(employee.id));

      setSelectedRoleId("");
      setSelectedRoleLevel(null);
      setCountryCode("");
      setStateCode("");
      setCityName("");

    } catch (err) {
      toast.error(err || "Failed to assign role");
    }
  };

  /* ================= REMOVE ROLE ================= */
  const handleRemove = async (scopeId) => {
    try {
      await dispatch(removeEmployeeScope(scopeId)).unwrap();
      toast.success("Role removed");
      dispatch(fetchEmployeeScopes(employee.id));
    } catch (err) {
      toast.error("Failed to remove role");
    }
  };

  /* ================= LEVEL VISIBILITY ================= */
  const showCountry = selectedRoleLevel >= 1;
  const showState = selectedRoleLevel >= 2;
  const showCity = selectedRoleLevel >= 3;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="w-[540px] bg-white h-full shadow-2xl flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div>
            <h3 className="text-lg font-semibold text-slate-800">
              Manage Roles
            </h3>
            <p className="text-sm text-slate-500">
              {employee.FirstName} {employee.LastName}
            </p>
          </div>

          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100">
            <FiX size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">

          {/* Assigned Roles */}
          <div>
            <h4 className="text-sm font-semibold text-slate-600 mb-4">
              Assigned Roles
            </h4>

            {scopes.length === 0 && (
              <p className="text-sm text-slate-400">No roles assigned.</p>
            )}

            <div className="space-y-3">
              {scopes.map((r) => (
                <div
                  key={r.id}
                  className="p-4 border rounded-xl bg-slate-50 flex justify-between items-center"
                >
                  <div>
                    <p className="font-medium text-slate-800">
                      {r.role?.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {[r.country_id, r.state_id, r.city_id]
                        .filter(Boolean)
                        .join(" > ")}
                    </p>
                  </div>

                  <button
                    onClick={() => handleRemove(r.id)}
                    className="text-xs text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Assign Role */}
          <div className="border-t pt-6 space-y-5">

            <FloatingSelect
              label="Role"
              value={selectedRoleId}
              onChange={handleRoleChange}
              options={roles.map((r) => ({
                label: r.name,
                value: r.id,
              }))}
            />

            {showCountry && (
              <FloatingSelect
                label="Country"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                options={countries}
              />
            )}

            {showState && (
              <FloatingSelect
                label="State"
                value={stateCode}
                onChange={(e) => setStateCode(e.target.value)}
                options={states}
              />
            )}

            {showCity && (
              <FloatingSelect
                label="City"
                value={cityName}
                onChange={(e) => setCityName(e.target.value)}
                options={cities}
              />
            )}

            <button
              onClick={handleAddRole}
              className="w-full bg-indigo-600 text-white py-2.5 rounded-xl hover:bg-indigo-700 transition"
            >
              Assign Role
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageRoleDrawer;