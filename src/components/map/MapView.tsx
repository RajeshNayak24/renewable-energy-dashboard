"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapView() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Prevent SSR + re-render issues
  if (!isMounted) return null;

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
      position: [43.0, -75.0],
      rate: 0.16,
    },
  ];

  return (
    <div className="h-[400px] w-full rounded-lg overflow-hidden">
      <MapContainer
        key="map" 
        center={[37.8, -96]}
        zoom={4}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {locations.map((loc, index) => (
          <Marker key={index} position={loc.position as any}>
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