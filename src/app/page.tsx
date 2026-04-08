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


export default function Home() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const result = await fetchElectricityPrices();
      console.log(result)
      setData(result);
      setLoading(false);
    }

    loadData();
  }, []);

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
        </>
      )}
    </div>
  );
}