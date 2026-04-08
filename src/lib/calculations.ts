import { store } from "./store";

export function calculateProject() {
  const { inputs } = store;

  const {
    systemSize,
    capacityFactor,
    installationCost,
    electricityRate,
  } = inputs;

  // BASIC CALCULATIONS 

  const annualEnergy =
    systemSize * 1000 * (capacityFactor / 100) * 24 * 365;

  const annualRevenue = annualEnergy * electricityRate;

  const totalCost = systemSize * 1000 * installationCost;

  // ADVANCED FINANCIALS 

  const years = 20;
  const discountRate = 0.08;

  // Cash flow array
  const cashFlows = [-totalCost];

  for (let i = 1; i <= years; i++) {
    cashFlows.push(annualRevenue);
  }

  // NPV
  let npv = 0;
  cashFlows.forEach((cf, i) => {
    npv += cf / Math.pow(1 + discountRate, i);
  });

  // PAYBACK PERIOD 
  let cumulative = 0;
  let payback = 0;

  for (let i = 0; i < cashFlows.length; i++) {
    cumulative += cashFlows[i];
    if (cumulative >= 0) {
      payback = i;
      break;
    }
  }

  // IRR (simple approximation) 
  function calculateIRR(cashFlows: number[]) {
    let rate = 0.1;

    for (let i = 0; i < 100; i++) {
      let npv = 0;
      for (let t = 0; t < cashFlows.length; t++) {
        npv += cashFlows[t] / Math.pow(1 + rate, t);
      }

      if (npv > 0) {
        rate += 0.01;
      } else {
        rate -= 0.01;
      }
    }

    return rate;
  }

  const irr = calculateIRR(cashFlows);

  const results = {
    annualEnergy,
    annualRevenue,
    totalCost,
    npv,
    payback,
    irr,
  };

  store.setResults(results);

  return results;
}