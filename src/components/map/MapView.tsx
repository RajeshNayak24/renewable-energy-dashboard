"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { LatLngExpression } from "leaflet";
import { store } from "@/lib/store";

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
      position: [43.0, -75.0],
      rate: 0.16,
    },
  ];

  const center: LatLngExpression = [37.8, -96];


  return (
    <div className="h-100 w-full rounded-lg overflow-hidden">
      <MapContainer
        key="map"
        center={center}
        zoom={4}
        scrollWheelZoom={true}
        className="h-full w-full"
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {locations.map((loc, index) => (
          <Marker
            key={index}
            position={loc.position as [number, number]}
            eventHandlers={{
              click: () => {
                store.setLocation(loc.name);
                store.setElectricityRate(loc.rate);
              },
            }}
          >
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
