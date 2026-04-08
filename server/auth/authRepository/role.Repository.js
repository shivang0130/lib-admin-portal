// server/auth/authRepository/role.Repository.js
import CustomError from "../../common/customError.middleware.js";
import { Role } from "../authSchema/index.js";

const roleRepo = {
  /* ================= CREATE ROLE ================= */
  async createRole(payload) {
    try {
      let { name, level, description } = payload;

      // Normalize
      level = Number(level);

      if (!name || !level) {
        throw new CustomError("Role name and level are required", 400);
      }

      if (!Number.isInteger(level) || level < 1 || level > 5) {
        throw new CustomError(
          "Invalid role level. Must be between 1 and 5",
          400
        );
      }

      const existingRole = await Role.findOne({ where: { name } });
      if (existingRole) {
        throw new CustomError("Role with this name already exists", 409);
      }

      return await Role.create({
        name: name.trim(),
        level,
        description,
      });
    } catch (err) {
      throw err instanceof CustomError
        ? err
        : new CustomError("Failed to create role", 500);
    }
  },


  /* ================= GET ALL ROLES ================= */
  async getAllRoles() {
    try {
      const roles = await Role.findAll({
        order: [["level", "ASC"]],
      });

      return roles;
    } catch (err) {
      console.error("🔥 ROLE FETCH ERROR:", err); // 👈 ADD THIS
      throw err instanceof CustomError
        ? err
        : new CustomError("Failed to fetch roles", 500);
    }
  },


  /* ================= UPDATE ROLE ================= */
  async updateRole(id, payload) {
    const role = await Role.findByPk(id);
    if (!role) throw new CustomError("Role not found", 404);

    const updateData = {};

    if (payload.name) {
      const name = payload.name.trim();

      const existing = await Role.findOne({
        where: { name },
      });

      if (existing && existing.id !== role.id) {
        throw new CustomError("Role with this name already exists", 409);
      }

      updateData.name = name;
    }

    if (payload.description !== undefined) {
      updateData.description = payload.description;
    }

    if (payload.level !== undefined) {
      const level = Number(payload.level);
      if (!Number.isInteger(level) || level < 1 || level > 5) {
        throw new CustomError("Invalid role level", 400);
      }
      updateData.level = level;
    }

    await role.update(updateData);
    return role;
  },


  /* ================= DELETE ROLE ================= */
  async deleteRole(id) {
    const role = await Role.findByPk(id);
    if (!role) throw new CustomError("Role not found", 404);

    await role.destroy();
  }

};

export default roleRepo;
