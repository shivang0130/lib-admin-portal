import UserAdmin from "./auth.Schema.js";
import AdminEmployee from "./adminEmployee.Schema.js";

import Role from "./role.Schema.js";
import Privilege from "./privilege.Schema.js";
import RolePrivilege from "./rolePrivilege.Schema.js";

import EmployeeScope from "./employeeScope.Schema.js";
import EmployeeShift from "./employeeShift.Schema.js";

/* ================= USER ↔ EMPLOYEE ================= */
UserAdmin.hasOne(AdminEmployee, {
  foreignKey: "user_id",
  as: "employee",
});

AdminEmployee.belongsTo(UserAdmin, {
  foreignKey: "user_id",
  as: "user",
});

/* ================= ROLE ↔ PRIVILEGE ================= */
Role.belongsToMany(Privilege, {
  through: RolePrivilege,
  foreignKey: "role_id",
  otherKey: "privilege_id",
  as: "privileges",
});

Privilege.belongsToMany(Role, {
  through: RolePrivilege,
  foreignKey: "privilege_id",
  otherKey: "role_id",
  as: "roles",
});

/* ================= EMPLOYEE ↔ SCOPE ================= */
AdminEmployee.hasMany(EmployeeScope, {
  foreignKey: "employee_id",
  as: "scopes",
});

EmployeeScope.belongsTo(AdminEmployee, {
  foreignKey: "employee_id",
  as: "employee",
});

/* ================= ROLE ↔ EMPLOYEE SCOPE ================= */
Role.hasMany(EmployeeScope, {
  foreignKey: "role_id",
  as: "scopes",
});

EmployeeScope.belongsTo(Role, {
  foreignKey: "role_id",
  as: "role",
});


/* ================= EMPLOYEE ↔ SHIFT ================= */
AdminEmployee.hasMany(EmployeeShift, {
  foreignKey: "employee_id",
  as: "shifts",
});

EmployeeShift.belongsTo(AdminEmployee, {
  foreignKey: "employee_id",
});

export {
  UserAdmin,
  AdminEmployee,
  Role,
  Privilege,
  RolePrivilege,
  EmployeeScope,
  EmployeeShift,
};
