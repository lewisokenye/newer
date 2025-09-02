import express from "express";
import { pool } from "../db.js";

const router = express.Router();

// Register new food source
router.post("/", async (req, res) => {
  try {
    const { name, type, latitude, longitude } = req.body;
    const [result] = await pool.query(
      "INSERT INTO food_sources (name, type, latitude, longitude) VALUES (?, ?, ?, ?)",
      [name, type, latitude, longitude]
    );
    res.json({ id: result.insertId, name, type, latitude, longitude });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// Get all food sources
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM food_sources");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;
