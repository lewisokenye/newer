
import express from "express";
import Paystack from "paystack-api";
import db from "../db.js";

const router = express.Router();
const paystack = Paystack(process.env.PAYSTACK_SECRET_KEY);

// 💰 Initialize money donation
router.post("/initialize", async (req, res) => {
  const { userId, email, amount } = req.body;

  try {
    const transaction = await paystack.transaction.initialize({
      email,
      amount: amount * 100, // convert to kobo
      callback_url: "http://localhost:3000/payment-callback",
      metadata: { userId }
    });

    res.json({ success: true, link: transaction.data.authorization_url });
  } catch (err) {
    console.error("Paystack init error:", err);
    res.status(500).json({ error: "Payment initialization failed" });
  }
});

// 💳 Webhook
router.post("/webhook", express.json(), async (req, res) => {
  try {
    const event = req.body;

    if (event.event === "charge.success") {
      const { reference, amount, metadata } = event.data;
      const userId = metadata.userId;
      const paidAmount = amount / 100;

      // Record donation
      await db.query(
        "INSERT INTO donations (user_id, donation_type, amount, reference) VALUES (?, 'money', ?, ?)",
        [userId, paidAmount, reference]
      );

      // Update rewards
      await db.query(
        "UPDATE user_rewards SET points = points + ?, streak = streak + 1 WHERE user_id = ?",
        [paidAmount, userId]
      );
    }

    res.sendStatus(200);
  } catch (err) {
    console.error("Webhook error:", err);
    res.sendStatus(500);
  }
});

export default router;