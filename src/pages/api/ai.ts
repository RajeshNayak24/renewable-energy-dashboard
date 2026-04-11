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
You are a renewable energy investment expert.

Answer the user's question using the project data below.

User Question:
"${question}"

Project Data:
- System Size: ${inputs.systemSize} kW
- Capacity Factor: ${inputs.capacityFactor}%
- Installation Cost: $${inputs.installationCost}/W
- Electricity Rate: $${inputs.electricityRate}/kWh
- Annual Energy: ${results.annualEnergy.toFixed(0)} kWh
- Annual Revenue: $${results.annualRevenue.toFixed(2)}
- Total Cost: $${results.totalCost.toFixed(2)}
- NPV: $${results.npv.toFixed(2)}
- IRR: ${(results.irr * 100).toFixed(2)}%
- Payback Period: ${results.payback} years

Instructions:
- Directly answer the question
- Be concise (3–5 sentences)
- Use numbers from the data when relevant
- Provide a clear recommendation
- Do NOT give generic answers
`;

    let answer = "";

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        temperature: 0.7, 
        messages: [
          {
            role: "system",
            content:
              "You are a smart, practical renewable energy investment advisor.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      });

      answer = response.choices[0].message.content || "";
    } catch (error) {
      console.error("OpenAI failed, using fallback");

      if (question.toLowerCase().includes("profitable")) {
        answer = `This project is ${
          results.npv > 0 ? "profitable" : "not profitable"
        }. The NPV is $${results.npv.toFixed(
          2,
        )}, and IRR is ${(results.irr * 100).toFixed(
          2,
        )}%, which indicates ${
          results.irr > 0.1 ? "a strong return." : "a modest return."
        }`;
      } else if (question.toLowerCase().includes("risk")) {
        answer = `The main risks come from electricity price and installation cost. With an IRR of ${(results.irr * 100).toFixed(
          2,
        )}%, the project is ${
          results.irr > 0.1 ? "relatively strong but still sensitive to cost changes." : "somewhat sensitive and should be evaluated carefully."
        }`;
      } else {
        answer = `Based on the project data, this investment has an NPV of $${results.npv.toFixed(
          2,
        )} and IRR of ${(results.irr * 100).toFixed(
          2,
        )}%. This suggests ${
          results.npv > 0 ? "a viable investment opportunity." : "it may not be financially attractive."
        }`;
      }
    }

    res.status(200).json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI request failed" });
  }
}