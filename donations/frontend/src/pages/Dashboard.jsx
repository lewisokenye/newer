import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-8">🌍 HungerLink Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-md">
        <button onClick={() => navigate("/donations")} className="p-6 bg-white shadow-md rounded-2xl hover:bg-green-100 transition">
          🤲 Make a Donation
        </button>
        <button onClick={() => navigate("/marketplace")} className="p-6 bg-white shadow-md rounded-2xl hover:bg-green-100 transition">
          🛒 View Marketplace
        </button>
        <button onClick={() => navigate("/rewards")} className="p-6 bg-white shadow-md rounded-2xl hover:bg-green-100 transition">
          🎖️ My Rewards
        </button>
        <button onClick={() => navigate("/map")} className="p-6 bg-white shadow-md rounded-2xl hover:bg-green-100 transition">
          📍 Food Banks Near Me
        </button>
      </div>
    </div>
  );
}
