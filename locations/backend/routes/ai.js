import express from "express";
import OpenAI from "openai";

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Suggest best food source type for a community
router.post("/suggest-source", async (req, res) => {
  try {
    const { communityDescription } = req.body;

    if (!communityDescription) {
      return res.status(400).json({ error: "communityDescription required" });
    }

    const prompt = `You are an SDG 2 expert. Based on this community description:
    "${communityDescription}"
    Suggest the best food solution (Food Bank, NGO, Urban Farm, Mobile Kitchen, etc.) 
    with a short reason. Return JSON with keys: "suggested_source" and "reason".`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Or "gpt-4.1-mini" if available
      messages: [
        { role: "system", content: "You are a helpful AI for food security and SDG 2." },
        { role: "user", content: prompt }
      ],
      temperature: 0.3,
      max_tokens: 300
    });

    const aiMessage = response.choices[0].message.content;

    res.json({ suggestion: aiMessage });
  } catch (err) {
    console.error("❌ AI Suggestion Error:", err);
    res.status(500).json({ error: "AI suggestion failed" });
  }
});

export default router;
