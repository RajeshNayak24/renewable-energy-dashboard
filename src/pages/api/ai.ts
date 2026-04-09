import { NextApiRequest, NextApiResponse } from "next";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    const { question, inputs, results } = req.body;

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
- Reference the provided data
- Give investment insight
`;

    let answer = "";

    try {
      // Try real OpenAI call
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      });

      answer = response.choices[0].message.content || "";
    } catch (error) {
      console.error("OpenAI failed, using fallback");

      // Fallback response (ALWAYS works)
      answer = `
Based on your project:

- IRR: ${(results.irr * 100).toFixed(2)}%
- NPV: $${results.npv.toFixed(2)}
- Payback: ${results.payback} years

This project appears ${
        results.npv > 0 ? "financially viable" : "not profitable"
      }.

IRR suggests ${
        results.irr > 0.1 ? "a strong return" : "a modest return"
      } relative to typical renewable energy investments.

Recommendation:
Consider ${
        results.npv > 0
          ? "moving forward with this investment"
          : "revising assumptions such as cost or electricity rate"
      }.
`;
    }

    res.status(200).json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI request failed" });
  }
}
