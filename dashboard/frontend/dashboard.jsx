// frontend/dashboard.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard({ user }) {
  const navigate = useNavigate();
  const [rewards, setRewards] = useState({ points: 0, streak: 0, badge: "Newbie" });

  useEffect(() => {
    async function fetchRewards() {
      try {
        const res = await fetch(`/api/rewards/${user.id}`);
        const data = await res.json();
        setRewards(data);
      } catch (err) {
        console.error("Error fetching rewards:", err);
      }
    }
    if (user?.id) fetchRewards();
  }, [user]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-6">
      {/* Welcome */}
      <h1 className="text-2xl font-bold mb-6">
        Welcome back, {user?.name || "User"} 🎉
      </h1>

      {/* Rewards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 w-full max-w-3xl">
        <div className="p-6 bg-white rounded-2xl shadow-lg text-center">
          <h2 className="text-lg font-semibold">⭐ Points</h2>
          <p className="text-3xl font-bold text-green-600">{rewards.points}</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-lg text-center">
          <h2 className="text-lg font-semibold">🔥 Streak</h2>
          <p className="text-3xl font-bold text-orange-600">{rewards.streak} days</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-lg text-center">
          <h2 className="text-lg font-semibold">🏅 Badge</h2>
          <p className="text-xl font-bold text-blue-600">{rewards.badge}</p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-lg">
        <button
          onClick={() => navigate("/donations")}
          className="p-6 bg-green-600 text-white text-xl font-semibold rounded-2xl shadow-lg hover:bg-green-700 transition duration-200"
        >
          🌍 Go to Marketplace / Donations
        </button>

        <button
          onClick={() => navigate("/map")}
          className="p-6 bg-blue-600 text-white text-xl font-semibold rounded-2xl shadow-lg hover:bg-blue-700 transition duration-200"
        >
          📍 View Food Map
        </button>
      </div>
    </div>
  );
}
