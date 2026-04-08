// server/auth/authSchema/privilege.Schema.js
import { DataTypes } from "sequelize";
import { sqlConn } from "../config/sql.config.js";

const Privilege = sqlConn.define(
  "privileges",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    code: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      comment: "CREATE_EMPLOYEE, VIEW_TICKETS, ASSIGN_SHIFT",
    },

    description: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    tableName: "privileges",
    timestamps: true,
    underscored: true,
  }
);

export default Privilege;
