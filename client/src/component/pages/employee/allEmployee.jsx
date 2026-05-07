// client\src\component\pages\employee\allEmployee.jsx
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployees } from "../../../index/employeeIndex/employeeIndex";
import { FiMoreVertical, FiPlus } from "react-icons/fi";
import AddEmployeeModal from "./AddEmployeeModal";
import ManageRoleDrawer from "./ManageRoleDrawer";

const dummyEmployees = [
  {
    id: 1,
    FirstName: "Amit",
    LastName: "Sharma",
    role: "Manager",
    status: "Active",
    user: { email: "amit.sharma@example.com" },
  },
  {
    id: 2,
    FirstName: "Priya",
    LastName: "Verma",
    role: "Staff",
    status: "Inactive",
    user: { email: "priya.verma@example.com" },
  },
  {
    id: 3,
    FirstName: "Rahul",
    LastName: "Mehta",
    role: "Admin",
    status: "Active",
    user: { email: "rahul.mehta@example.com" },
  },
];

const ITEMS_PER_PAGE = 6;

const AllEmployee = () => {
  const dispatch = useDispatch();

  const { list, loading, error } = useSelector(
    (state) => state.employee
  );

  const { showAddEmployeeForm } = useSelector(
    (state) => state.ui
  );

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);


  const employees =
    !loading && list && list.length > 0 ? list : dummyEmployees;

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const fullName =
        `${emp.FirstName} ${emp.LastName}`.toLowerCase();

      const matchesSearch =
        fullName.includes(search.toLowerCase()) ||
        emp.user?.email?.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "" || emp.role === roleFilter;

      const matchesStatus =
        statusFilter === "" || emp.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [employees, search, roleFilter, statusFilter]);

  const totalPages = Math.ceil(
    filteredEmployees.length / ITEMS_PER_PAGE
  );

  const paginatedEmployees = filteredEmployees.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="p-8 bg-white min-h-full">

      {/*  ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">
            Employee Directory
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Manage and monitor all registered employees.
          </p>
        </div>

        <button
          onClick={() => dispatch({ type: "ui/showAddEmployeeForm" })}
          className="flex items-center gap-2 
            bg-indigo-600 hover:bg-indigo-700 
            text-white px-5 py-2.5 
            rounded-xl text-sm font-medium 
            shadow-sm hover:shadow-md 
            hover:ring-2 hover:ring-indigo-300 
            transition duration-200"
        >
          <FiPlus size={16} />
          Add Employee
        </button>
      </div>

      {/* ================= SEARCH & FILTER ================= */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8">

        <input
          type="text"
          placeholder="Search by name or email..."
          className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 w-full lg:w-1/3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
          className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Manager">Manager</option>
          <option value="Staff">Staff</option>
        </select>

        <select
          className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

      </div>

      {/* ================= LOADING / ERROR ================= */}
      {loading && (
        <p className="text-sm text-slate-500 mb-4">
          Fetching employees...
        </p>
      )}

      {error && (
        <p className="text-sm text-red-500 mb-4">
          {error}
        </p>
      )}

      {/* ================= CARD GRID ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {paginatedEmployees.map((emp) => (
          <div
            key={emp.id}
            className="bg-indigo-50/40 rounded-2xl border border-indigo-100 shadow-sm hover:shadow-md transition p-6"
          >
            <div className="flex items-center justify-between mb-4">

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-indigo-200 text-indigo-700 font-semibold text-lg">
                  {emp.FirstName.charAt(0)}
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800">
                    {emp.FirstName} {emp.LastName}
                  </h4>
                  <p className="text-sm text-slate-500">
                    {emp.user?.email}
                  </p>
                </div>
              </div>

              <div className="relative">

                <button
                  onClick={() =>
                    setOpenMenuId(openMenuId === emp.id ? null : emp.id)
                  }
                  className="p-2 rounded-full hover:bg-indigo-100 transition"
                >
                  <FiMoreVertical size={18} className="text-slate-500" />
                </button>

                {openMenuId === emp.id && (
                  <div className="
      absolute right-0 mt-2 w-44
      bg-white rounded-xl shadow-lg border border-slate-200
      z-20 animate-fadeIn
    ">

                    <button
                      onClick={() => {
                        setOpenMenuId(null);
                        console.log("Edit profile", emp.id);
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-indigo-50 rounded-t-xl"
                    >
                      Edit Profile
                    </button>

                    <button
                      onClick={() => {
                        setOpenMenuId(null);
                        setSelectedEmployee(emp);
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-indigo-50"
                    >
                      Manage Role
                    </button>

                    <button
                      onClick={() => {
                        setOpenMenuId(null);
                        console.log("Delete employee", emp.id);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-b-xl"
                    >
                      Delete Employee
                    </button>

                  </div>
                )}

              </div>

            </div>

            <div className="flex items-center justify-between mt-4">
              <span className="text-xs px-3 py-1.5 rounded-full bg-indigo-200 text-indigo-800">
                {emp.role || "Staff"}
              </span>

              <span
                className={`text-xs px-3 py-1.5 rounded-full ${emp.status === "Inactive"
                  ? "bg-red-100 text-red-600"
                  : "bg-green-100 text-green-700"
                  }`}
              >
                {emp.status || "Active"}
              </span>
            </div>
          </div>
        ))}

      </div>

      {/* ================= PAGINATION ================= */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-10">

          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm disabled:opacity-40"
          >
            Prev
          </button>

          <span className="text-sm text-slate-600">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm disabled:opacity-40"
          >
            Next
          </button>

        </div>
      )}

      {/* ================= ADD EMPLOYEE MODAL ================= */}
      {showAddEmployeeForm && (
        <AddEmployeeModal
          onClose={() =>
            dispatch({ type: "ui/hideAddEmployeeForm" })
          }
        />
      )}

      {/* ===================== Manage Role=========================== */}
      {selectedEmployee && (
        <ManageRoleDrawer
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}

    </div>
  );
};

export default AllEmployee;
