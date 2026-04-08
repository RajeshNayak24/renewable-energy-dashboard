import { store } from "./store";

export function calculateProject() {
  const { inputs } = store;

  const {
    systemSize,
    capacityFactor,
    installationCost,
    electricityRate,
  } = inputs;

  // Annual Energy Production (kWh)
  const annualEnergy =
    systemSize * 1000 * (capacityFactor / 100) * 24 * 365;

  // Annual Revenue ($)
  const annualRevenue = annualEnergy * electricityRate;

  // Total Project Cost ($)
  const totalCost = systemSize * 1000 * installationCost;

  const results = {
    annualEnergy,
    annualRevenue,
    totalCost,
  };

  store.setResults(results);

  return results;
}