"use client";

import dynamic from "next/dynamic";
import { store } from "@/lib/store";

const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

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

  return (
    <div className="h-[400px] w-full rounded-lg overflow-hidden">
      {/* @ts-ignore */}
      <MapContainer
        center={[37.8, -96]}
        zoom={4}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        {/* @ts-ignore */}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {locations.map((loc, index) => (
          // @ts-ignore
          <Marker
            key={index}
            position={loc.position}
            eventHandlers={{
              click: () => {
                store.setLocation(loc.name);
                store.setElectricityRate(loc.rate);
              },
            }}
          >
            {/* @ts-ignore */}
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