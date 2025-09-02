
import express from "express";
import db from "../db.js";

const router = express.Router();

// 🏆 Fetch rewards for a user
router.get("/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const [rows] = await db.query("SELECT * FROM user_rewards WHERE user_id = ?", [userId]);
    res.json(rows[0] || {});
  } catch (err) {
    console.error("Rewards fetch error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;