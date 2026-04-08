type Scenario = "base" | "optimistic";

interface ProjectInputs {
  systemSize: number;
  capacityFactor: number;
  installationCost: number;
  electricityRate: number;
  degradationRate: number;
}

interface ProjectResults {
  annualEnergy: number;
  annualRevenue: number;
  totalCost: number;

  npv: number;
  irr: number;
  payback: number;
}

interface AppState {
  location: string;
  electricityRate: number;

  inputs: ProjectInputs;
  results: ProjectResults;

  scenario: Scenario;

  setLocation: (loc: string) => void;
  setElectricityRate: (rate: number) => void;
  updateInputs: (inputs: Partial<ProjectInputs>) => void;
  setResults: (results: ProjectResults) => void;
  setScenario: (scenario: Scenario) => void;
}

export const store: AppState = {
  location: "USA",
  electricityRate: 0.12,

  inputs: {
    systemSize: 1000,
    capacityFactor: 20,
    installationCost: 1.5,
    electricityRate: 0.12,
    degradationRate: 0.5,
  },

  results: {
    annualEnergy: 0,
    annualRevenue: 0,
    totalCost: 0,

    npv: 0,
    irr: 0,
    payback: 0,
  },

  scenario: "base",

  setLocation(loc) {
    this.location = loc;
  },

  setElectricityRate(rate) {
    this.electricityRate = rate;
    this.inputs.electricityRate = rate;
  },

  updateInputs(newInputs) {
    this.inputs = { ...this.inputs, ...newInputs };
  },

  setResults(results) {
    this.results = results;
  },

  setScenario(scenario) {
    this.scenario = scenario;
  },
};
