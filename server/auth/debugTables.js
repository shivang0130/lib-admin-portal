// // temporary debug script
// import { sqlConn } from "./config/sql.config.js";

// const tables = await sqlConn.query("SHOW TABLES;");
// console.log(tables);
// process.exit();


// temporary debug script
import { sqlConn } from "./config/sql.config.js";

try {
  const [columns] = await sqlConn.query(`
    SHOW COLUMNS FROM employee_scope;
  `);

  console.log("Columns in employee_scope:");
  console.table(columns);

} catch (err) {
  console.error("Error fetching columns:", err);
}

process.exit();


// server/auth/debugTables.js

// import { sqlConn } from "./config/sql.config.js";


// await sqlConn.getQueryInterface().dropTable("employee_scope");
// console.log("employee_scope dropped");
// process.exit();