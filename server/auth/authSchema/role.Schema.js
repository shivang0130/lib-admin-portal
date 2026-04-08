import { DataTypes } from "sequelize";
import { sqlConn } from "../config/sql.config.js";

const Role = sqlConn.define(
  "roles", // 👈 Sequelize MODEL name
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },

    level: {
      type: DataTypes.INTEGER,
      allowNull: false,
      comment: "1=Country,2=State,3=Region,4=City,5=Employee",
    },

    description: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    tableName: "roles", // ✅ ACTUAL DB TABLE
    timestamps: true,
    underscored: true,
    freezeTableName: true,
  }
);

export default Role;
