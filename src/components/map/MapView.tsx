"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapView() {
  const locations = [
    {
      name: "California",
      position: [36.7783, -119.4179],
      rate: 0.18,
    },
    {
      name: "Texas",
      position: [31.9686, -99.9018],
      rate: 0.12,
    },
    {
      name: "New York",
      position: [43.0000, -75.0000],
      rate: 0.16,
    },
  ];

  return (
    <div className="h-100 w-full rounded-lg overflow-hidden">
      <MapContainer
        center={[37.8, -96] as [number, number]}
        zoom={4}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution='© OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {locations.map((loc, index) => (
          <Marker key={index} position={loc.position as [number, number]}>
            <Popup>
              <strong>{loc.name}</strong>
              <br />
              Electricity Rate: ${loc.rate}/kWh
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}