import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import donationRoutes from "./routes/donations.js";
import marketplaceRoutes from "./routes/marketplace.js";
import rewardsRoutes from "./routes/rewards.js";
import paystackRoutes from "./routes/paystack.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '1mb' }));

// Configs
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// API Routes
app.use("/api/donations", donationRoutes);
app.use("/api/marketplace", marketplaceRoutes);
app.use("/api/rewards", rewardsRoutes);
app.use("/api/payments", paystackRoutes);

app.get("/", (req, res) => {
  res.send("🌍 HungerLink Backend is running...");
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
