import React, { useState, useEffect } from "react";
import axios from "axios";

export default function RegisterLocation({ defaultCoords }) {
  const [form, setForm] = useState({
    name: "",
    type: "food_bank",
    contact: "",
    phone: "",
    email: "",
    address: "",
    latitude: defaultCoords?.lat || "",
    longitude: defaultCoords?.lng || "",
    notes: ""
  });
  const [loading, setLoading] = useState(false);
  const [aiSummary, setAiSummary] = useState(null);

  useEffect(()=> {
    if (defaultCoords?.lat) setForm(f => ({ ...f, latitude: defaultCoords.lat, longitude: defaultCoords.lng }));
  }, [defaultCoords]);

  function change(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.name || !form.latitude || !form.longitude) return alert("Name and coordinates required");
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/locations/register", form);
      alert("Registered: " + (res.data.message || "OK"));
      // Optionally request AI summary
      const ai = await axios.post("http://localhost:5000/api/ai/location-summary", {
        name: form.name, type: form.type, address: form.address, notes: form.notes
      });
      setAiSummary(ai.data.ai);
      // clear or leave
    } catch (err) {
      console.error(err);
      alert("Error: " + (err.response?.data?.error || err.message));
    } finally { setLoading(false); }
  }

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-3">Register Food Bank / NGO / Farm</h3>
      <form onSubmit={submit} className="space-y-3">
        <input name="name" value={form.name} onChange={change} placeholder="Organization name" className="w-full p-2 border rounded" />
        <select name="type" value={form.type} onChange={change} className="w-full p-2 border rounded">
          <option value="food_bank">Food Bank</option>
          <option value="ngo">NGO</option>
          <option value="farm">Farm</option>
          <option value="other">Other</option>
        </select>
        <input name="contact" value={form.contact} onChange={change} placeholder="Contact person" className="w-full p-2 border rounded" />
        <input name="phone" value={form.phone} onChange={change} placeholder="Phone (e.g., 2547...)" className="w-full p-2 border rounded" />
        <input name="email" value={form.email} onChange={change} placeholder="Email" className="w-full p-2 border rounded" />
        <input name="address" value={form.address} onChange={change} placeholder="Address" className="w-full p-2 border rounded" />
        <div className="grid grid-cols-2 gap-2">
          <input name="latitude" value={form.latitude} onChange={change} placeholder="Latitude" className="p-2 border rounded" />
          <input name="longitude" value={form.longitude} onChange={change} placeholder="Longitude" className="p-2 border rounded" />
        </div>
        <textarea name="notes" value={form.notes} onChange={change} placeholder="Notes (hours, special instructions)" className="w-full p-2 border rounded" />
        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading ? "Registering..." : "Register Location"}
        </button>
      </form>

      {aiSummary && (
        <div className="mt-4 p-3 border rounded bg-gray-50">
          <h4 className="font-semibold">AI Suggested Description</h4>
          {aiSummary.description ? <p className="mt-2">{aiSummary.description}</p> : <pre>{JSON.stringify(aiSummary.raw || aiSummary, null, 2)}</pre>}
          {aiSummary.tips && (
            <div className="mt-2">
              <h5 className="font-medium">Tips</h5>
              <ul className="list-disc list-inside">
                {aiSummary.tips.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}
          {aiSummary.suggested_opening_hours && <div className="mt-2"><strong>Suggested hours:</strong> {aiSummary.suggested_opening_hours}</div>}
        </div>
      )}
    </div>
  );
}
