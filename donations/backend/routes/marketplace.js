
import express from "express";
import db from "../db.js";

const router = express.Router();

//  List available food
router.get("/", async (req, res) => {
  try {
    const [items] = await db.query("SELECT * FROM marketplace");
    res.json(items);
  } catch (err) {
    console.error("Marketplace fetch error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

//  Add new item
router.post("/add", async (req, res) => {
  const { userId, foodType, quantity, expiry } = req.body;
  try {
    await db.query(
      "INSERT INTO marketplace (user_id, foodType, quantity, expiry) VALUES (?, ?, ?, ?)",
      [userId, foodType, quantity, expiry]
    );
    res.json({ success: true, message: "✅ Food item added to marketplace!" });
  } catch (err) {
    console.error("Marketplace insert error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;