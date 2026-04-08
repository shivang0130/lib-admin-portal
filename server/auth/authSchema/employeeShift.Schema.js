// server/auth/authSchema/employeeShift.Schema.js
import { DataTypes } from "sequelize";
import { sqlConn } from "../config/sql.config.js";
import AdminEmployee from "./adminEmployee.Schema.js";

const EmployeeShift = sqlConn.define(
  "employee_shift",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    employee_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: AdminEmployee,
        key: "id",
      },
      onDelete: "CASCADE",
    },

    shift_start: {
      type: DataTypes.TIME,
      allowNull: false,
      comment: "08:00",
    },

    shift_end: {
      type: DataTypes.TIME,
      allowNull: false,
      comment: "16:00",
    },

    timezone: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: "Asia/Kolkata",
    },

    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "employee_shift",
    timestamps: true,
    underscored: true,
  }
);

export default EmployeeShift;
