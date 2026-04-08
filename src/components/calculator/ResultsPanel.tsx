"use client";

import { store } from "@/lib/store";
import { useEffect, useState } from "react";

export default function ResultsPanel() {
  const [results, setResults] = useState(store.results);

  useEffect(() => {
    const interval = setInterval(() => {
      setResults({ ...store.results });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 border rounded-lg space-y-4">
      <h2 className="text-lg font-semibold">Project Results</h2>

      <div className="grid grid-cols-1 gap-2">
        <div className="border p-2 rounded">
          <strong>Annual Energy:</strong> {results.annualEnergy.toFixed(0)} kWh
        </div>

        <div className="border p-2 rounded">
          <strong>Annual Revenue:</strong> ${results.annualRevenue.toFixed(2)}
        </div>

        <div className="border p-2 rounded">
          <strong>Total Cost:</strong> ${results.totalCost.toFixed(2)}
        </div>

        <div className="border p-2 rounded">
          <strong>NPV:</strong> ${results.npv.toFixed(2)}
        </div>

        <div className="border p-2 rounded">
          <strong>IRR:</strong> {(results.irr * 100).toFixed(2)}%
        </div>

        <div className="border p-2 rounded">
          <strong>Payback Period:</strong> {results.payback} years
        </div>
      </div>
    </div>
  );
}
