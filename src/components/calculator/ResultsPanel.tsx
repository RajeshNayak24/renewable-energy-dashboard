"use client";

import { store } from "@/lib/store";
import { useEffect, useState } from "react";

export default function ResultsPanel() {
  const [results, setResults] = useState(store.results);

  const formatCurrency = (value: number) =>
    `$${value.toLocaleString(undefined, {
      maximumFractionDigits: 2,
    })}`;

  useEffect(() => {
    const interval = setInterval(() => {
      setResults({ ...store.results });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-5 rounded-xl bg-zinc-800 border border-zinc-700 space-y-5">
      <h2 className="text-lg font-semibold text-white">Project Results</h2>

      <div className="grid grid-cols-1 gap-3">
        <div className="p-3 rounded bg-zinc-900 hover:bg-zinc-800 transition duration-200 border border-zinc-700">
          <p className="text-sm text-zinc-400">Annual Energy</p>
          <p className="text-lg font-semibold text-white">
            {results.annualEnergy.toFixed(0)} kWh
          </p>
        </div>

        <div className="p-3 rounded bg-zinc-900 hover:bg-zinc-800 transition duration-200 border border-zinc-700">
          <p className="text-sm text-zinc-400">Annual Revenue</p>
          <p className="text-lg font-semibold text-white">
            {formatCurrency(results.annualRevenue)}
          </p>
        </div>

        <div className="p-3 rounded bg-zinc-900 hover:bg-zinc-800 transition duration-200 border border-zinc-700">
          <p className="text-sm text-zinc-400">Total Cost</p>
          <p className="text-lg font-semibold text-white">
            {formatCurrency(results.totalCost)}
          </p>
        </div>

        <div className="p-4 rounded bg-green-600/10 border border-green-500">
          <p className="text-sm text-green-400">NPV</p>
          <p className="text-xl font-bold text-green-400">
            {formatCurrency(results.npv)}
          </p>
        </div>

        <div className="p-4 rounded bg-blue-600/10 border border-blue-500">
          <p className="text-sm text-blue-400">IRR</p>
          <p className="text-xl font-bold text-blue-400">
            {(results.irr * 100).toFixed(2)}%
          </p>
        </div>

        <div className="p-4 rounded bg-yellow-600/10 border border-yellow-500">
          <p className="text-sm text-yellow-400">Payback Period</p>
          <p className="text-xl font-bold text-yellow-400">
            {results.payback} years
          </p>
        </div>
      </div>
    </div>
  );
}
