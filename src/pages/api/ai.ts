import { NextApiRequest, NextApiResponse } from "next";
import OpenAI from "openai";
import { store } from "@/lib/store";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { question } = req.body;

    const { inputs, results } = store;

  
    const prompt = `
You are an expert renewable energy investment analyst.

User Question:
${question}

Project Inputs:
- System Size: ${inputs.systemSize} kW
- Capacity Factor: ${inputs.capacityFactor}%
- Installation Cost: $${inputs.installationCost}/W
- Electricity Rate: $${inputs.electricityRate}/kWh

Project Results:
- Annual Energy: ${results.annualEnergy.toFixed(0)} kWh
- Annual Revenue: $${results.annualRevenue.toFixed(2)}
- Total Cost: $${results.totalCost.toFixed(2)}
- NPV: $${results.npv.toFixed(2)}
- IRR: ${(results.irr * 100).toFixed(2)}%
- Payback Period: ${results.payback} years

Instructions:
- Answer clearly and concisely
- Reference the provided data in your explanation
- Give investment insight (not generic explanation)
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const answer = response.choices[0].message.content;

    res.status(200).json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI request failed" });
  }
}