// server/auth/authRepository/employee.Repository.js
import { sqlConn } from "../config/sql.config.js";
import CustomError from "../../common/customError.middleware.js";
import bcrypt from "bcrypt";
import { UserAdmin, AdminEmployee, EmployeeScope, Role } from "../authSchema/index.js";

const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS || "10", 10);

// 🔐 DEFAULT PASSWORD POLICY
const DEFAULT_PASSWORD = "Temp@123";

const employeeRepo = {
  async createEmployee(payload) {
    const t = await sqlConn.transaction();

    try {
      const {
        name,
        email,
        FirstName,
        MiddleName,
        LastName,
        Gender,
        PrmAdd,
        PrmCity,
        PrmState,
        PrmCountry,
        PrmPin,
        Mobile,
        JoinDate,
      } = payload;

      if (!email) {
        throw new CustomError("Email is required", 400);
      }

      const normalizedEmail = email.trim().toLowerCase();
      const username = normalizedEmail;

      const passwordHash = await bcrypt.hash(
        DEFAULT_PASSWORD,
        SALT_ROUNDS
      );

      /* ================= CREATE USER ================= */
      const user = await UserAdmin.create(
        {
          name: name || FirstName || null,
          email: normalizedEmail,
          username,
          password: passwordHash,
          email_verified: false,
          last_login: new Date(),
        },
        { transaction: t }
      );

      /* ================= CREATE EMPLOYEE ================= */
      const employee = await AdminEmployee.create(
        {
          user_id: user.id,

          FirstName,
          MiddleName,
          LastName,
          Gender,
          PrmAdd,
          PrmCity,
          PrmState,
          PrmCountry,
          PrmPin,
          Mobile,
          EmailAddress: normalizedEmail,
          JoinDate,
        },
        { transaction: t }
      );

      await t.commit();

      return {
        userId: user.id,
        employeeId: employee.id,
        username,
        defaultPasswordUsed: true,
      };

    } catch (err) {
      await t.rollback();
      throw new CustomError(
        err.message || "Failed to create employee",
        err.status || 500
      );
    }
  },


  // 🔹 Get ALL employees
  async getAllEmployees() {
    try {
      const employees = await AdminEmployee.findAll({
        include: [
          {
            model: UserAdmin,
            as: "user",
            attributes: [
              "id",
              "name",
              "email",
              "username",
              "email_verified",
              "last_login",
            ],
          },
          // {
          //   model: EmployeeScope,
          //   as: "scope",
          //   include: [
          //     {
          //       model: Role,
          //       as: "role",
          //       attributes: ["id", "name", "level"],
          //     },
          //   ],
          // },
        ],
      });

      return employees;
    } catch (err) {
      console.error("GET EMPLOYEES ERROR:", err); // 🔥 Add this
      throw new CustomError("Failed to fetch employees", 500);
    }
  },



  // 🔹 Get employee by ID
  async getEmployeeById(employeeId) {
    try {
      const employee = await AdminEmployee.findOne({
        where: { id: employeeId },
        include: [
          {
            model: UserAdmin,
            as: "user",   // 🔥 REQUIRED
            attributes: [
              "id",
              "name",
              "email",
              "username",
              "email_verified",
            ],
          },
        ],
      });

      if (!employee) {
        throw new CustomError("Employee not found", 404);
      }

      return employee;
    } catch (err) {
      throw err;
    }
  },


  //Assign role to employee

  async assignRoleToEmployee(employeeId, payload) {
    const { role_id, country_id, state_id, city_id } = payload;

    // prevent duplicate scope
    const existing = await EmployeeScope.findOne({
      where: {
        employee_id: employeeId,
        role_id,
        country_id: country_id || null,
        state_id: state_id || null,
        city_id: city_id || null,
      },
    });

    if (existing) {
      throw new CustomError("This role scope already assigned", 409);
    }

    return await EmployeeScope.create({
      employee_id: employeeId,
      role_id,
      country_id: country_id || null,
      state_id: state_id || null,
      city_id: city_id || null,
    });
  },

  async getEmployeeScopes(employeeId) {
    return await EmployeeScope.findAll({
      where: { employee_id: employeeId },
      include: [
        {
          model: Role,
          as: "role",
          attributes: ["id", "name", "level"],
        },
      ],
    });
  },

  async removeEmployeeScope(scopeId) {
    const scope = await EmployeeScope.findByPk(scopeId);
    if (!scope) throw new CustomError("Scope not found", 404);

    await scope.destroy();
  },
};

export default employeeRepo;
