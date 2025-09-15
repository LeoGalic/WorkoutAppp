// backend/routes/auth.js
import express from "express"
import { db } from "../db.js"

const router = express.Router()

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body
  if (!email || !password) {
    return res.status(400).json({ message: "Email i lozinka su obavezni" })
  }

  const [rows] = await db.execute("SELECT id FROM users WHERE email = ?", [email])
  if (rows.length > 0) {
    return res.status(400).json({ message: "Email već postoji" })
  }

  await db.execute(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name || null, email, password]
  )

  res.json({ user: { name, email }, token: "mock-jwt-token" })
})

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body
  const [rows] = await db.execute(
    "SELECT id, name, email FROM users WHERE email = ? AND password = ?",
    [email, password]
  )

  if (rows.length === 0) {
    return res.status(401).json({ message: "Neispravan email ili lozinka" })
  }

  const user = rows[0]
  res.json({ user, token: "mock-jwt-token" })
})

export default router
