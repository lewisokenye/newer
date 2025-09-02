// frontend/DonateButton.jsx
import { useState } from "react";

export default function DonateButton({ userId, donationType }) {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleDonate = async () => {
    setLoading(true);
    setFeedback("");

    const body = {
      userId,
      type: donationType, // "food" or "money"
      amount: donationType === "money" ? 50 : null, // example
      description: donationType === "food" ? "5kg of rice" : "Support with money",
    };

    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (res.ok) {
        setFeedback(
          `🎉 Donation successful! You now have ${data.points} points, streak: ${data.streak}, badges: ${data.badges.join(", ")}`
        );
      } else {
        setFeedback(`❌ Error: ${data.error}`);
      }
    } catch (err) {
      setFeedback("❌ Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleDonate}
        disabled={loading}
        className="px-4 py-2 bg-green-600 text-white rounded-lg"
      >
        {loading ? "Processing..." : `Donate ${donationType}`}
      </button>
      {feedback && <p className="mt-2 text-sm">{feedback}</p>}
    </div>
  );
}
