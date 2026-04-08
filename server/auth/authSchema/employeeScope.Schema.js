import { DataTypes } from "sequelize";
import { sqlConn } from "../config/sql.config.js";
import AdminEmployee from "./adminEmployee.Schema.js";
import Role from "./role.Schema.js";

const EmployeeScope = sqlConn.define(
  "employee_scope",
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

    role_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Role,
        key: "id",
      },
      onDelete: "CASCADE",
    },

    country_id: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },

    state_id: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },

    region_id: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },

    city_id: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
  },
  {
    tableName: "employee_scope",
    timestamps: false,
    underscored: true,
  }
);

export default EmployeeScope;
