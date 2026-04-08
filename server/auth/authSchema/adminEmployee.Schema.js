// server/auth/authSchema/adminEmployee.Schema.js

import { DataTypes } from "sequelize";
import { sqlConn } from "../config/sql.config.js";
import UserAdmin from "./auth.Schema.js";

const AdminEmployee = sqlConn.define(
    "Admins_Employee",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },

        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: UserAdmin,
                key: "id",
            },
            onDelete: "CASCADE",
            onUpdate: "CASCADE",
        },

        Dated: {
            type: DataTypes.DATE,
            allowNull: true,
        },

        Initial: {
            type: DataTypes.STRING(30),
            allowNull: true,
        },

        FirstName: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },

        MiddleName: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },

        LastName: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },

        Code: {
            type: DataTypes.STRING(30),
            allowNull: true,
        },

        FInitial: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },

        Father: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },

        BirthDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },

        Gender: {
            type: DataTypes.STRING(6),
            allowNull: true,
        },

        PrmAdd: {
            type: DataTypes.STRING(100),
            allowNull: true,
        },

        PrmCityid: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },

        PrmStateid: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },

        PrmPin: {
            type: DataTypes.STRING(20),
            allowNull: true,
        },

        PrmCountry: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },

        Mobile: {
            type: DataTypes.STRING(20),
            allowNull: true,
        },

        EmailAddress: {
            type: DataTypes.STRING(100),
            allowNull: true,
        },

        AdochDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },

        JoinDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
    },
    {
        tableName: "Admins_Employee",
        timestamps: false, // legacy ERP table
        indexes: [], 
    }
);

export default AdminEmployee;
