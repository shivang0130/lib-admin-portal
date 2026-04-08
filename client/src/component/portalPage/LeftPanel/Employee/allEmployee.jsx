//client/src/component/portalPage/LeftPanel/Employee/allEmployee.jsx

import { useEffect, useState } from "react";
import axios from "axios";

const AllEmployee = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/auth/employees",
          { withCredentials: true }
        );
        setEmployees(res.data.data || []);
      } catch (err) {
        console.error("Failed to load employees", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <h3 className="font-semibold text-gray-800 mb-3">
        Employees
      </h3>

      {loading ? (
        <p className="text-sm text-gray-500">Loading employees…</p>
      ) : employees.length === 0 ? (
        <p className="text-sm text-gray-500">No employees found</p>
      ) : (
        <ul className="space-y-2 text-sm text-gray-700">
          {employees.map(emp => (
            <li
              key={emp.id}
              className="p-2 rounded hover:bg-gray-100 cursor-pointer"
            >
              <div className="font-medium">
                {emp.FirstName} {emp.LastName}
              </div>
              <div className="text-xs text-gray-500">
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
