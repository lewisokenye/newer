// backend/routes/rewards.js
import express from "express";
import db from "../db.js"; // your MySQL connection

const router = express.Router();

// GET user rewards
router.get("/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const [rows] = await db.query(
      "SELECT points, streak, badge FROM user_rewards WHERE user_id = ?",
      [userId]
    );
    if (rows.length === 0) {
      return res.json({ points: 0, streak: 0, badge: "Newbie" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching rewards:", err);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;
