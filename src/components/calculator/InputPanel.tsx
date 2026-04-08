"use client";

import { store } from "@/lib/store";
import { calculateProject } from "@/lib/calculations";
import { useState } from "react";

export default function InputPanel() {
  const [inputs, setInputs] = useState({ ...store.inputs });

  function handleChange(
  e: React.ChangeEvent<HTMLInputElement>
) {
  const { name, value } = e.target;

  const updated = {
    ...inputs,
    [name]: Number(value),
  };

  // Update local state (triggers re-render)
  setInputs(updated);

  // Update global store
  store.updateInputs(updated);

  // Run calculations
  calculateProject();
}
  return (
    <div className="p-4 border rounded-lg space-y-4">
      <h2 className="text-lg font-semibold">
        Project Inputs
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <input
          type="number"
          name="systemSize"
          value={inputs.systemSize}
          onChange={handleChange}
          placeholder="System Size (kW)"
          className="border p-2 rounded"
        />

        <input
          type="number"
          name="capacityFactor"
          value={inputs.capacityFactor}
          onChange={handleChange}
          placeholder="Capacity Factor (%)"
          className="border p-2 rounded"
        />

        <input
          type="number"
          name="installationCost"
          value={inputs.installationCost}
          onChange={handleChange}
          placeholder="Installation Cost ($/W)"
          className="border p-2 rounded"
        />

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