// client/src/component/portalPage/RightPanel/Employee/allEmployee.jsx

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployees } from "../../../../index/employeeIndex/employeeIndex";

const AllEmployee = () => {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector(
    (state) => state.employee
  );

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <h3 className="font-semibold text-slate-800 mb-3">
        Employees
      </h3>

      {loading && (
        <p className="text-sm text-slate-500">Loading employees…</p>
      )}

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      {!loading && list.length === 0 && (
        <p className="text-sm text-slate-500">
          No employees found
        </p>
      )}

      {!loading && list.length > 0 && (
        <ul className="space-y-2 text-sm text-slate-700">
          {list.map((emp) => (
            <li
              key={emp.id}
              className="p-2 rounded hover:bg-slate-100 cursor-pointer"
            >
              <div className="font-medium">
                {emp.FirstName} {emp.LastName}
              </div>
              <div className="text-xs text-slate-500">
                {emp.user?.email}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AllEmployee;
