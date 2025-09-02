import React, { useState } from "react";
import LocationsMap from "./components/LocationsMap";
import RegisterLocation from "./components/RegisterLocation";
import FindNearby from "./components/FindNearby";

export default function App() {
  const [selectedCoords, setSelectedCoords] = useState(null);

  // pass selected point from map via events (you can lift state or use a small event bus)
  // For simplicity, you can modify LocationsMap to call a prop onSelect(latlng)
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">HungerLink — Map & Local Partners</h1>
      <LocationsMap center={{ lat: -1.2921, lng: 36.8219 }} zoom={6} />
      <div className="grid md:grid-cols-2 gap-6">
        <RegisterLocation defaultCoords={selectedCoords} />
        <FindNearby defaultLat={-1.2921} defaultLng={36.8219} />
      </div>
    </div>
  );
}
