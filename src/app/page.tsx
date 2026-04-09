"use client";

import { useEffect, useState } from "react";
import { fetchElectricityPrices } from "@/lib/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import MetricCard from "@/components/dashboard/MetricCard";
import InputPanel from "@/components/calculator/InputPanel";
import ResultsPanel from "@/components/calculator/ResultsPanel";
import AIChat from "@/components/ai/AIChat";

import dynamic from "next/dynamic";

const MapView = dynamic(() => import("@/components/map/MapView"), {
  ssr: false,
});

export default function Home() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const result = await fetchElectricityPrices();
      console.log(result);
      setData(result);
      setLoading(false);
    }

    loadData();
  }, []);

  const latest = Number(data[0]?.price || 0);

  const avg =
    data.reduce((sum, item) => sum + Number(item.price), 0) /
    (data.length || 1);

  const trend =
    data.length > 1
      ? Number(data[0].price) > Number(data[1].price)
        ? "Up"
        : "Down"
      : "N/A";

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">
        U.S. Electricity Price (Recent Data)
      </h1>

      {loading && <p>Loading...</p>}

      {!loading && data.length === 0 && <p>No data available</p>}

      {!loading && data.length > 0 && (
        <>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.slice(0, 12).reverse()}>
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="price" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MetricCard
              title="Latest Price"
              value={`$${latest.toFixed(3)}/kWh`}
            />
            <MetricCard
              title="Average Price"
              value={`$${avg.toFixed(3)}/kWh`}
            />
            <MetricCard title="Trend" value={trend} />
          </div>

          <div>
            <h2 className="font-semibold mb-2">Recent Data</h2>
            <ul className="space-y-2">
              {data.slice(0, 5).map((item, index) => (
                <li key={index} className="border p-2 rounded">
                  {item.period} — ${item.price}
                </li>
              ))}
            </ul>
          </div>

          <hr className="my-8" />

          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Project Economics Calculator</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputPanel />
              <ResultsPanel />
            </div>
          </div>

          <hr className="my-8" />

          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Research Assistant</h1>

            <AIChat />
          </div>

          <hr className="my-8" />
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Geographic Visualization</h1>

            <MapView />
          </div>
        </>
      )}
    </div>
  );
}
