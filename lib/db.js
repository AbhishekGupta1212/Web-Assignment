import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "localhost",
  user: "school_user",
  password: "StrongPassword123!",
  database:"school_db",
});
