// server/auth/authRoute/auth.Router.js
import express from "express";
import authController from "../authController/auth.Controller.js";
import employeeController from "../authController/employee.Controller.js";
import roleController from "../authController/role.Controller.js";
import jwtAuth from "../../common/auth.middleware.js";

const router = express.Router();

// TEMP: open route (no auth)
router.post("/create-admin", authController.createAdmin);

/* ================= AUTH ================= */
// router.post("/signUp", authController.signUp);
router.post("/login", authController.login);
router.get("/me", jwtAuth, authController.me);
router.post("/logout", jwtAuth, authController.logout);
router.get("/users",  authController.getAllUsers);
router.post("/refresh", authController.refresh);


/* ================= EMPLOYEE ================= */
router.post("/addemployee", jwtAuth, employeeController.addEmployee);
router.get("/employees", jwtAuth, employeeController.getAllEmployees);
router.get("/employees/:id", jwtAuth, employeeController.getEmployeeById);
router.post("/employees/:id/roles", jwtAuth, employeeController.assignRole);
router.get("/employees/:id/roles", jwtAuth, employeeController.getScopes);
router.delete("/employees/roles/:scopeId", jwtAuth, employeeController.removeScope);

/* ================= ROLES ================= */
router.post("/roles", jwtAuth, roleController.createRole);
router.get("/roles", jwtAuth, roleController.getAllRoles);
router.put("/roles/:id", jwtAuth, roleController.updateRole);
router.delete("/roles/:id", jwtAuth, roleController.deleteRole);


export default router;
