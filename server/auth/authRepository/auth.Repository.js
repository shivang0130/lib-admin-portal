// server/auth/authRepository/auth.Repository.js
import { UserAdmin, AdminEmployee } from "../authSchema/index.js";
import CustomError from "../../common/customError.middleware.js";
import { Op } from "sequelize";

const authRepo = {
  async createUser({ name, email, username, passwordHash }) {
    try {
      const existing = await UserAdmin.findOne({
        where: {
          [Op.or]: [{ email }, { username }],
        },
      });

      if (existing) {
        throw new CustomError("Email or username already in use", 409);
      }

      const newUser = await UserAdmin.create({
        name: name || null,
        email,
        username: username || null,
        password: passwordHash,
        email_verified: false,
        last_login: new Date(),
      });

      return {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        username: newUser.username,
      };
    } catch (err) {
      if (err instanceof CustomError) throw err;
      throw new CustomError(err.message || "DB error on createUser", 500);
    }
  },

  async getAllUsers() {
    try {
      const users = await UserAdmin.findAll({
        attributes: [
          "id",
          "name",
          "email",
          "username",
          "email_verified",
          "last_login",
          "created_at",
        ],
        order: [["id", "DESC"]],
      });

      return users;
    } catch (err) {
      throw new CustomError(
        err.message || "DB error on getAllUsers",
        500
      );
    }
  },

  async findByEmail(email) {
    try {
      const user = await UserAdmin.findOne({ where: { email } });
      return user;
    } catch (err) {
      throw new CustomError(err.message || "DB error on findByEmail", 500);
    }
  },

  async findByUsername(username) {
    try {
      const user = await UserAdmin.findOne({ where: { username } });
      return user;
    } catch (err) {
      throw new CustomError(err.message || "DB error on findByUsername", 500);
    }
  },

  async findById(id) {
    try {
      const user = await UserAdmin.findByPk(id, {
        attributes: [
          "id",
          "name",
          "email",
          "username",
          "picture",
          "email_verified",
          "created_at",
          "last_login",
        ],
      });
      return user;
    } catch (err) {
      throw new CustomError(err.message || "DB error on findById", 500);
    }
  },

  async updateLastLogin(id) {
    try {
      await UserAdmin.update(
        { last_login: new Date() },
        { where: { id } }
      );
    } catch (err) {
      console.error("Failed to update last login:", err.message || err);
    }
  },

  async isAnyUserExists() {
    try {
      const user = await UserAdmin.findOne({
        attributes: ["id"],
      });
      return !!user;
    } catch (err) {
      throw new CustomError(err.message || "DB error", 500);
    }
  },
};

export default authRepo;
