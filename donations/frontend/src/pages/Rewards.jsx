import { useEffect, useState } from "react";
import { getRewards } from "../api/rewards";
import RewardsCard from "../components/RewardsCard";

export default function Rewards() {
  const [rewards, setRewards] = useState(null);

  useEffect(() => {
    getRewards(1).then(setRewards); // Example: userId=1
  }, []);

  if (!rewards) return <p className="p-6">Loading rewards...</p>;

  return (
    <div className="p-6 bg-yellow-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">🎖️ My Rewards</h1>
      <RewardsCard rewards={rewards} />
    </div>
  );
}