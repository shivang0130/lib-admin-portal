// server/auth/authController/employee.Controller.js
import employeeRepo from "../authRepository/employee.Repository.js";

const employeeController = {
  async addEmployee(req, res, next) {
    try {
      const result = await employeeRepo.createEmployee(req.body);
      return res.status(201).json({
        message: "Employee created successfully",
        data: result,
      });
    } catch (err) {
      next(err);
    }
  },

  async getAllEmployees(req, res, next) {
    try {
      const data = await employeeRepo.getAllEmployees();
      res.status(200).json({ data });
    } catch (err) {
      next(err);
    }
  },

  async getEmployeeById(req, res, next) {
    try {
      const { id } = req.params;
      const data = await employeeRepo.getEmployeeById(id);
      res.status(200).json({ data });
    } catch (err) {
      next(err);
    }
  },


  //Assign role to employee
  async assignRole(req, res, next) {
    try {
      const { id } = req.params;
      const data = await employeeRepo.assignRoleToEmployee(id, req.body);
      res.status(201).json({ message: "Role assigned", data });
    } catch (err) {
      next(err);
    }
  },

  async getScopes(req, res, next) {
    try {
      const { id } = req.params;
      const data = await employeeRepo.getEmployeeScopes(id);
      res.status(200).json({ data });
    } catch (err) {
      next(err);
    }
  },

  async removeScope(req, res, next) {
    try {
      const { scopeId } = req.params;
      await employeeRepo.removeEmployeeScope(scopeId);
      res.status(200).json({ message: "Role removed" });
    } catch (err) {
      next(err);
    }
  },
};

export default employeeController;
