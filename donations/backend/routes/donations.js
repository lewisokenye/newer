
import express from "express";
import db from "../db.js";

const router = express.Router();

//  Food Donation
router.post("/food", async (req, res) => {
  const { userId, foodType, quantity } = req.body;
  try {
    await db.query(
      "INSERT INTO donations (user_id, donation_type, details) VALUES (?, 'food', ?)",
      [userId, JSON.stringify({ foodType, quantity })]
    );

    await db.query(
      "UPDATE user_rewards SET points = points + 10, streak = streak + 1 WHERE user_id = ?",
      [userId]
    );

    res.json({ success: true, message: "✅ Food donation recorded, points awarded!" });
  } catch (err) {
    console.error("Food donation error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;