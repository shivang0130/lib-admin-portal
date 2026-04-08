// server/config/sql.config.js
import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const useSSL = (process.env.SQL_SSL || "false").toLowerCase() === "true";

const sequelize = new Sequelize(
  process.env.SQL_DATABASE,
  process.env.SQL_USER,
  process.env.SQL_PASSWORD,
  {
    host: process.env.SQL_HOST,
    port: process.env.SQL_PORT || 3306,
    dialect: "mysql",
    logging: false,
    
  }
);

async function connectSQL() {
  try {
    await sequelize.authenticate();
    // Keep sync in dev only; in production use migrations
    await sequelize.sync({ force: false });

    console.log("✅ SQL Database connected successfully!");
  } catch (error) {
    console.error("Unable To Connect sql:", error.message || error);
    throw error;
  }
}

export { sequelize as sqlConn, connectSQL };
