// server/auth/authController/role.Controller.js
import roleRepo from "../authRepository/role.Repository.js";

const roleController = {
  /* ================= CREATE ROLE ================= */
  async createRole(req, res, next) {
    try {
      const role = await roleRepo.createRole(req.body);
      return res.status(201).json({
        message: "Role created successfully",
        data: role,
      });
    } catch (err) {
      next(err);
    }
  },

  /* ================= GET ALL ROLES ================= */
  async getAllRoles(req, res, next) {
    try {
      const data = await roleRepo.getAllRoles();
      return res.status(200).json({ data });
    } catch (err) {
      next(err);
    }
  },

  /* ================= UPDATE ROLE ================= */
  async updateRole(req, res, next) {
    try {
      const role = await roleRepo.updateRole(req.params.id, req.body);
      return res.status(200).json({
        message: "Role updated successfully",
        data: role,
      });
    } catch (err) {
      next(err);
    }
  },

  /* ================= DELETE ROLE ================= */
  async deleteRole(req, res, next) {
    try {
      await roleRepo.deleteRole(req.params.id);
      return res.status(200).json({
        message: "Role deleted successfully",
      });
    } catch (err) {
      next(err);
    }
  },

};

export default roleController;
