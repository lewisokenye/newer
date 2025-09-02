// backend/donations.js
const express = require("express");
const mysql = require("mysql2/promise");
const router = express.Router();

const dbConfig = {
  host: "localhost",
  user: "pap",
  password: "1234",
  database: "hungerlinkdb"
};

const POINTS_PER_FOOD_DONATION = 15;
const POINTS_PER_MONEY_DONATION = 10;

const BADGES = [
  { name: "Bronze Donor", threshold: 100 },
  { name: "Silver Donor", threshold: 300 },
  { name: "Gold Donor", threshold: 600 },
];

// Helper: determine badge
function getBadge(points) {
  let earnedBadge = null;
  for (let b of BADGES) {
    if (points >= b.threshold) earnedBadge = b.name;
  }
  return earnedBadge;
}

// Unified donation endpoint
router.post("/donate", async (req, res) => {
  const { userId, type, amount, description } = req.body;

  if (!["food", "money"].includes(type)) {
    return res.status(400).json({ error: "Invalid donation type" });
  }

  const connection = await mysql.createConnection(dbConfig);

  try {
    // Ensure user exists
    const [rows] = await connection.execute("SELECT * FROM users WHERE id = ?", [userId]);
    if (rows.length === 0) return res.status(404).json({ error: "User not found" });
    let user = rows[0];

    // Record donation
    await connection.execute(
      "INSERT INTO donations (user_id, type, amount, description) VALUES (?, ?, ?, ?)",
      [userId, type, amount || null, description || null]
    );

    // Assign points
    let pointsEarned = type === "food" ? POINTS_PER_FOOD_DONATION : POINTS_PER_MONEY_DONATION;
    let points = user.points + pointsEarned;

    // Handle streak
    let streak = user.streak;
    let today = new Date().toISOString().split("T")[0];

    if (user.lastDonationDate === today) {
      // streak unchanged
    } else {
      let yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      let yStr = yesterday.toISOString().split("T")[0];

      if (user.lastDonationDate === yStr) {
        streak += 1;
      } else {
        streak = 1;
      }
    }

    // Update user
    await connection.execute(
      "UPDATE users SET points = ?, streak = ?, lastDonationDate = ? WHERE id = ?",
      [points, streak, today, userId]
    );

    // Badge check
    const badge = getBadge(points);
    if (badge) {
      const [badgeCheck] = await connection.execute(
        "SELECT * FROM badges WHERE user_id = ? AND badge_name = ?",
        [userId, badge]
      );
      if (badgeCheck.length === 0) {
        await connection.execute(
          "INSERT INTO badges (user_id, badge_name) VALUES (?, ?)",
          [userId, badge]
        );
      }
    }

    // Fetch updated badges
    const [badges] = await connection.execute(
      "SELECT badge_name FROM badges WHERE user_id = ?",
      [userId]
    );

    res.json({
      message: "Donation recorded successfully",
      donation: { type, amount, description },
      points,
      streak,
      badges: badges.map((b) => b.badge_name),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Donation failed" });
  } finally {
    connection.end();
  }
});

module.exports = router;
