import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import donationRoutes from "./routes/donations.js";
import marketplaceRoutes from "./routes/marketplace.js";
import rewardsRoutes from "./routes/rewards.js"; // ✅ new rewards route
import aiRoutes from "./routes/ai.js"; // if you had OpenAI endpoints

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Attach your routes
app.use("/api/donations", donationRoutes);
app.use("/api/marketplace", marketplaceRoutes);
app.use("/api/rewards", rewardsRoutes);   // ✅ add here
app.use("/api/ai", aiRoutes);

// Base route
app.get("/", (req, res) => {
  res.send("🌍 HungerLink Backend is running...");
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
