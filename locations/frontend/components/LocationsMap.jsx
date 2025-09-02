import React, { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import axios from "axios";
import "leaflet/dist/leaflet.css";

// Fix default icon issue in some builds
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

function LocationMarker({ onPlaceSelected }) {
  // marker user can place by clicking map
  useMapEvents({
    click(e) {
      onPlaceSelected && onPlaceSelected(e.latlng);
    }
  });
  return null;
}

export default function LocationsMap({ center = { lat: -1.2921, lng: 36.8219 }, zoom = 6 }) {
  const [locations, setLocations] = useState([]);
  const [selectedLatLng, setSelectedLatLng] = useState(null);
  const mapRef = useRef();

  useEffect(() => { fetchLocations(); }, []);

  async function fetchLocations() {
    try {
      const res = await axios.get("http://localhost:5000/api/locations");
      setLocations(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  function handleMapClick(latlng) {
    setSelectedLatLng(latlng);
    // maybe open registration modal externally
    // For demonstration, we set the location and leave to parent to register
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card">
        <MapContainer center={[center.lat, center.lng]} zoom={zoom} style={{ height: 500, width: "100%" }} whenCreated={map => (mapRef.current = map)}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <LocationMarker onPlaceSelected={handleMapClick} />
          {locations.map(loc => (
            <Marker key={loc.id} position={[Number(loc.latitude), Number(loc.longitude)]}>
              <Popup>
                <div className="text-sm">
                  <strong>{loc.name}</strong><br />
                  <em>{loc.type}</em><br />
                  <div>{loc.address}</div>
                  <div className="mt-2">
                    <button onClick={() => alert(`Phone: ${loc.phone || 'N/A'}`)} className="btn btn-primary btn-sm">Contact</button>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="card">
        <h3 className="text-xl font-semibold">Selected point</h3>
        {selectedLatLng ? (
          <div className="mt-3">
            <p>Lat: {selectedLatLng.lat.toFixed(6)}</p>
            <p>Lng: {selectedLatLng.lng.toFixed(6)}</p>
            <p className="mt-3 text-sm text-gray-600">Click the map to select a location to prefill the registration form.</p>
          </div>
        ) : (
          <p className="text-gray-500">Click the map to select a point for registering a new food bank / NGO / farm.</p>
        )}
      </div>
    </div>
  );
}
