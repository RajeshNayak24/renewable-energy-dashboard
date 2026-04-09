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
    <div className="p-4 border rounded-lg space-y-4">
      <h2 className="text-lg font-semibold">Project Inputs</h2>

      <div className="grid grid-cols-2 gap-4">
        <label htmlFor="systemSize">System Size (kW)</label>
        <input
          type="number"
          name="systemSize"
          value={inputs.systemSize}
          onChange={handleChange}
          placeholder="System Size (kW)"
          className="border p-2 rounded"
        />

        <label htmlFor="capacityFactor">Capacity Factor (%)</label>
        <input
          type="number"
          name="capacityFactor"
          value={inputs.capacityFactor}
          onChange={handleChange}
          placeholder="Capacity Factor (%)"
          className="border p-2 rounded"
        />

        <label htmlFor="installationCost">Installation Cost ($/W)</label>
        <input
          type="number"
          name="installationCost"
          value={inputs.installationCost}
          onChange={handleChange}
          placeholder="Installation Cost ($/W)"
          className="border p-2 rounded"
        />

        <label htmlFor="electricityRate">Electricity Rate ($/kWh)</label>
        <input
          type="number"
          name="electricityRate"
          value={inputs.electricityRate}
          onChange={handleChange}
          placeholder="Electricity Rate ($/kWh)"
          className="border p-2 rounded"
        />
      </div>
    </div>
  );
}
