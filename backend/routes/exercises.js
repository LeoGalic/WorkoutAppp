// backend/routes/exercises.js
import express from "express"
import db from "../db.js"

const router = express.Router()

// GET lista sa filterima + paginacija
router.get("/", (req, res) => {
  const { bodyPart, q, page = 1, limit = 6 } = req.query
  const offset = (page - 1) * limit

  let sql = "SELECT * FROM exercises WHERE 1=1"
  const params = []

  if (bodyPart) {
    sql += " AND bodyPart = ?"
    params.push(bodyPart)
  }
  if (q) {
    sql += " AND (title LIKE ? OR instructions LIKE ?)"
    params.push("%" + q + "%", "%" + q + "%")
  }

  sql += " LIMIT ? OFFSET ?"
  params.push(parseInt(limit), parseInt(offset))

  db.query(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ message: "Greška pri dohvaćanju" })

    // ukupno za paginaciju
    db.query("SELECT COUNT(*) as cnt FROM exercises", (err2, countRes) => {
      if (err2) return res.status(500).json({ message: "Greška pri brojanju" })
      res.json({ total: countRes[0].cnt, data: rows })
    })
  })
})

// POST dodavanje
router.post("/", (req, res) => {
  const { title, bodyPart, videoUrl, instructions, coverImage } = req.body
  const sql = "INSERT INTO exercises (title, bodyPart, videoUrl, instructions, coverImage) VALUES (?, ?, ?, ?, ?)"
  db.query(sql, [title, bodyPart, videoUrl, instructions, coverImage], (err, result) => {
    if (err) return res.status(500).json({ message: "Greška pri dodavanju" })
    res.json({ id: result.insertId, title, bodyPart, videoUrl, instructions, coverImage })
  })
})

// DELETE po id
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM exercises WHERE id = ?"
  db.query(sql, [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Greška pri brisanju" })
    res.json({ message: "Deleted" })
  })
})

export default router
