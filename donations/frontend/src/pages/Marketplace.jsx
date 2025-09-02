import { useEffect, useState } from "react";
import { getMarketplace } from "../api/marketplace";

export default function Marketplace() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getMarketplace().then(setItems);
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">🛒 Food Marketplace</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="bg-white shadow rounded-xl p-4">
            <h2 className="text-lg font-bold">{item.name}</h2>
            <p className="text-sm text-gray-500">{item.description}</p>
            <p className="mt-2 font-semibold text-green-700">Qty: {item.quantity}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
