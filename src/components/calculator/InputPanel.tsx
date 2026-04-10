"use client";

import { store } from "@/lib/store";
import { calculateProject } from "@/lib/calculations";
import { useState, useEffect } from "react";

export default function InputPanel() {
  const [inputs, setInputs] = useState({ ...store.inputs });

  useEffect(() => {
    calculateProject();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setInputs({ ...store.inputs });
      calculateProject();
    }, 200);

    return () => clearInterval(interval);
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    const updated = {
      ...inputs,
      [name]: Number(value),
    };

    setInputs(updated);

    store.updateInputs(updated);
  }
  return (
    <div className="p-5 rounded-xl bg-zinc-800 border border-zinc-700 space-y-5">
      <h2 className="text-lg font-semibold text-white">Project Inputs</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* System Size */}
        <div className="flex flex-col">
          <label className="text-sm text-zinc-400 mb-1">System Size (kW)</label>
          <input
            type="number"
            name="systemSize"
            value={inputs.systemSize}
            onChange={handleChange}
            className="bg-zinc-900 hover:bg-zinc-800 transition duration-200 border border-zinc-700 text-white p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Capacity Factor */}
        <div className="flex flex-col">
          <label className="text-sm text-zinc-400 mb-1">
            Capacity Factor (%)
          </label>
          <input
            type="number"
            name="capacityFactor"
            value={inputs.capacityFactor}
            onChange={handleChange}
            className="bg-zinc-900 hover:bg-zinc-800 transition duration-200 border border-zinc-700 text-white p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Installation Cost */}
        <div className="flex flex-col">
          <label className="text-sm text-zinc-400 mb-1">
            Installation Cost ($/W)
          </label>
          <input
            type="number"
            name="installationCost"
            value={inputs.installationCost}
            onChange={handleChange}
            className="bg-zinc-900 hover:bg-zinc-800 transition duration-200 border border-zinc-700 text-white p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Electricity Rate */}
        <div className="flex flex-col">
          <label className="text-sm text-zinc-400 mb-1">
            Electricity Rate ($/kWh)
          </label>
          <input
            type="number"
            name="electricityRate"
            value={inputs.electricityRate}
            onChange={handleChange}
            className="bg-zinc-900 hover:bg-zinc-800 transition duration-200 border border-zinc-700 text-white p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>
    </div>
  );
}
