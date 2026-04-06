import { GoogleGenAI, Type } from "@google/genai";
import { DataCenter } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateSimulatedBenchmarks(count: number): Promise<DataCenter[]> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate ${count} realistic data center facility logs for AI-ready and high-density computing sites (10-50MW). 
    Return as a JSON array of DataCenter objects. 
    Include fields: name, location, type (Enterprise/Colocation/Edge/Hyperscale), coolingSystem, coolingCircuit, totalPower, itLoad, pue (1.05-1.2), wue, cue, upsSystem, maxRackDensity (40-100), itLoadPerSqM, deployRate, gridCapacity, tierLevel, costFactor, designTemp, designHumidity, isAIReady (true), liquidCoolingRatio (0.4-1.0), chipTempTarget (60-70), energyCostPerKwh (0.08-0.25), waterCostPerM3 (1.0-3.0), tenantCount (1-50), slaCompliance (0.999-0.99999).
    CRITICAL: Every facility MUST include a "halls" array with 2-4 DataHall objects. Each hall should have a name (e.g. Hall A), itLoad, pue, status (Healthy/Warning), and utilization (0.0-1.0).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            location: { type: Type.STRING },
            type: { type: Type.STRING },
            coolingSystem: { type: Type.STRING },
            coolingCircuit: { type: Type.STRING },
            totalPower: { type: Type.NUMBER },
            itLoad: { type: Type.NUMBER },
            pue: { type: Type.NUMBER },
            wue: { type: Type.NUMBER },
            cue: { type: Type.NUMBER },
            upsSystem: { type: Type.STRING },
            maxRackDensity: { type: Type.NUMBER },
            itLoadPerSqM: { type: Type.NUMBER },
            deployRate: { type: Type.NUMBER },
            gridCapacity: { type: Type.NUMBER },
            tierLevel: { type: Type.NUMBER },
            costFactor: { type: Type.NUMBER },
            designTemp: { type: Type.NUMBER },
            designHumidity: { type: Type.NUMBER },
            isAIReady: { type: Type.BOOLEAN },
            liquidCoolingRatio: { type: Type.NUMBER },
            chipTempTarget: { type: Type.NUMBER },
            energyCostPerKwh: { type: Type.NUMBER },
            waterCostPerM3: { type: Type.NUMBER },
            tenantCount: { type: Type.NUMBER },
            slaCompliance: { type: Type.NUMBER },
            halls: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  itLoad: { type: Type.NUMBER },
                  pue: { type: Type.NUMBER },
                  status: { type: Type.STRING, enum: ['Healthy', 'Warning', 'Critical'] },
                  utilization: { type: Type.NUMBER },
                  isAIHall: { type: Type.BOOLEAN }
                },
                required: ['id', 'name', 'itLoad', 'pue', 'status', 'utilization']
              }
            }
          },
          required: ["name", "location", "type", "pue", "totalPower", "itLoad", "isAIReady", "energyCostPerKwh", "waterCostPerM3", "slaCompliance"],
        },
      },
    },
  });

  const raw = JSON.parse(response.text || "[]");
  return raw.map((item: any) => ({
    ...item,
    id: crypto.randomUUID(),
    dataConfidence: 'Estimated',
    connectivityType: 'Manual'
  }));
}

export async function analyzeCoolingEfficiency(data: DataCenter[]): Promise<string> {
  const summary = data.map(d => `${d.name} (${d.location}): PUE ${d.pue}, Cooling: ${d.coolingSystem}`).join('\n');
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `As a Lead Mechanical Engineer, analyze the following data center cooling efficiency data and provide 3 strategic recommendations for improving global PUE and reducing water consumption (WUE). Keep it technical and concise.\n\n${summary}`,
  });

  return response.text || "No insights available at this time.";
}
