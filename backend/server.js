import express from "express"
import cors from "cors"
import mysql from "mysql2/promise"
import "./db.js"
import authRoutes from "./routes/auth.js"
import exerciseRoutes from "./routes/exercises.js"

const app = express()
app.use(cors())
app.use(express.json())

// 🔹 MySQL konekcija
export const db = await mysql.createConnection({
  host: "localhost",
  user: "root",      // ako imaš user drugog imena promijeni
  password: "",      // ako imaš lozinku stavi je ovdje
  database: "workoutapp"
})

console.log("✅ MySQL povezan")

// test ruta
app.get("/api/health", (req, res) => {
  res.json({ ok: true, ts: Date.now() })
})

// rute
app.use("/api/auth", authRoutes)
app.use("/api/exercises", exerciseRoutes)

const PORT = 4000
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`)
})
