// server/auth/authSchema/rolePrivilege.Schema.js
import { DataTypes } from "sequelize";
import { sqlConn } from "../config/sql.config.js";
import Role from "./role.Schema.js";
import Privilege from "./privilege.Schema.js";

const RolePrivilege = sqlConn.define(
  "role_privileges",
  {
    role_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: Role,
        key: "id",
      },
      onDelete: "CASCADE",
    },

    privilege_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: Privilege,
        key: "id",
      },
      onDelete: "CASCADE",
    },
  },
  {
    tableName: "role_privileges",
    timestamps: false,
    underscored: true,
  }
);

export default RolePrivilege;
