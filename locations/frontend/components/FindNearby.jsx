import React, { useState } from "react";
import axios from "axios";

export default function FindNearby({ defaultLat, defaultLng }) {
  const [lat, setLat] = useState(defaultLat || "");
  const [lng, setLng] = useState(defaultLng || "");
  const [radius, setRadius] = useState(5);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  async function search(e) {
    e.preventDefault();
    if (!lat || !lng) return alert("Enter lat and lng");
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/locations/nearby", {
        params: { lat, lng, radius }
      });
      setResults(res.data);
    } catch (err) {
      console.error(err);
      alert("Search error");
    } finally { setLoading(false); }
  }

  return (
    <div className="card">
      <h3 className="text-xl font-semibold">Find Nearby Locations</h3>
      <form onSubmit={search} className="mt-3 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <input value={lat} onChange={e => setLat(e.target.value)} placeholder="Latitude" className="p-2 border rounded" />
          <input value={lng} onChange={e => setLng(e.target.value)} placeholder="Longitude" className="p-2 border rounded" />
        </div>
        <div className="flex gap-2 items-center">
          <input type="number" value={radius} onChange={e => setRadius(e.target.value)} className="p-2 border rounded w-24" />
          <span>km radius</span>
          <button className="btn btn-accent ml-auto" type="submit">{loading ? "Searching..." : "Search"}</button>
        </div>
      </form>

      <div className="mt-4">
        {results.length === 0 ? <p className="text-gray-500">No results</p> :
          <ul className="space-y-2">
            {results.map(r => (
              <li key={r.id} className="p-3 border rounded">
                <div className="flex justify-between">
                  <div>
                    <strong>{r.name}</strong> <span className="text-sm text-gray-500">({r.type})</span>
                    <div className="text-sm">{r.address}</div>
                    <div className="text-sm text-gray-600">Distance: {Number(r.distance_km).toFixed(2)} km</div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        }
      </div>
    </div>
  );
}
