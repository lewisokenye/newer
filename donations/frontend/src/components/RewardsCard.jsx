export default function RewardsCard({ rewards }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <p className="text-lg">⭐ Points: {rewards.points}</p>
      <p className="text-lg">🔥 Streak: {rewards.streak} days</p>
      <p className="text-lg">🏅 Badges: {JSON.parse(rewards.badges).join(", ")}</p>
    </div>
  );
}
