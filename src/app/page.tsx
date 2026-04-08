"use client";

import { useEffect, useState } from "react";
import { fetchElectricityPrices } from "@/lib/api";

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
        <ul className="space-y-2">
          {data.slice(0, 10).map((item, index) => (
            <li key={index} className="border p-2 rounded">
              <strong>{item.period}</strong> — ${item.price} per kWh
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}