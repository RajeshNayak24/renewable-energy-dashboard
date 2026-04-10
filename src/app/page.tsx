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
import AIChatModal from "@/components/ai/AIChatModal";
import dynamic from "next/dynamic";
import Image from "next/image";

const MapView = dynamic(() => import("@/components/map/MapView"), {
  ssr: false,
});

interface PriceData {
  price: string | number;
  period: string;
}

export default function Home() {
  const [data, setData] = useState<PriceData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const result = await fetchElectricityPrices();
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
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/Renewenergy.png" alt="Energy" width={50} height={50} />
            <div>
              <h1 className="text-3xl font-bold">
                Renewable Energy Investment Dashboard
              </h1>
              <p className="text-zinc-400">
                Analyze market trends, optimize investments, and explore
                insights
              </p>
            </div>
          </div>
        </div>

        {loading && (
          <p className="text-zinc-400 animate-pulse">Loading market data...</p>
        )}

        {!loading && data.length > 0 && (
          <>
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

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-zinc-900 hover:bg-zinc-800 transition duration-200 p-6 rounded-xl border border-zinc-800">
                  <h2 className="text-lg font-semibold mb-4">Market Trends</h2>

                  <div className="w-full h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={data.slice(0, 12).reverse()}>
                        <XAxis dataKey="period" stroke="#888" />
                        <YAxis stroke="#888" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#18181b",
                            border: "1px solid #3f3f46",
                            borderRadius: "8px",
                            color: "#fff",
                          }}
                          labelStyle={{ color: "#a1a1aa" }}
                          itemStyle={{ color: "#22c55e" }}
                        />
                        <Line
                          type="monotone"
                          dataKey="price"
                          stroke="#22c55e"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-zinc-900 hover:bg-zinc-800 transition duration-200 p-6 rounded-xl border border-zinc-800">
                  <h2 className="text-lg font-semibold mb-4">
                    Geographic Insights
                  </h2>
                  <MapView />
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-zinc-900 hover:bg-zinc-800 transition duration-200 p-4 rounded-xl border border-zinc-800">
                  <h2 className="text-lg font-semibold mb-4">Calculator</h2>

                  <div className="space-y-4">
                    <InputPanel />
                    <ResultsPanel />
                  </div>
                </div>
                <AIChatModal />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
