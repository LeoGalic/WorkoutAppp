// backend/db.js
import mysql from "mysql2/promise"

// (možeš prebaciti ove vrijednosti u .env kasnije)
export const db = await mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "workoutapp",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})
