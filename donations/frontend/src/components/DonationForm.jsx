import { useState } from "react";
import { makeDonation } from "../api/donations";
import PaymentButton from "./PaymentButton";

export default function DonationForm() {
  const [donationType, setDonationType] = useState("food");
  const [details, setDetails] = useState("");
  const [amount, setAmount] = useState("");

  const handleDonate = async () => {
    try {
      await makeDonation({ userId: 1, donationType, details, amount });
      alert("✅ Donation recorded successfully!");
    } catch (err) {
      alert("❌ Error: " + err.message);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">🤲 Make a Donation</h2>
      <select value={donationType} onChange={(e) => setDonationType(e.target.value)} className="border p-2 rounded w-full mb-4">
        <option value="food">Food</option>
        <option value="money">Money</option>
      </select>

      {donationType === "food" ? (
        <textarea placeholder="Describe the food..." className="border p-2 rounded w-full mb-4" value={details} onChange={(e) => setDetails(e.target.value)} />
      ) : (
        <input type="number" placeholder="Enter amount" className="border p-2 rounded w-full mb-4" value={amount} onChange={(e) => setAmount(e.target.value)} />
      )}

      <button onClick={handleDonate} className="w-full bg-green-600 text-white p-3 rounded-xl hover:bg-green-700">
        Donate Now
      </button>

      {donationType === "money" && amount > 0 && (
        <div className="mt-4">
          <PaymentButton amount={amount} email="test@example.com" />
        </div>
      )}
    </div>
  );
}
