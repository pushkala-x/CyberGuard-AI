import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" }) as any;

export async function analyzeThreat(logData: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
    You are an AI Cybersecurity Expert. Analyze the following network log data and identify any potential security threats.
    
    Log Data:
    ${logData}
    
    Return your analysis in the following JSON format:
    {
      "attack_type": "string (e.g., DoS, Brute Force, Normal, etc.)",
      "severity": "string (CRITICAL, HIGH, MEDIUM, LOW)",
      "confidence": number (0-100),
      "description": "string (short explanation of the threat)",
      "recommendation": "string (action to take)"
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Failed to parse AI response");
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return {
      attack_type: "Analysis Error",
      severity: "LOW",
      confidence: 0,
      description: "Could not complete AI analysis.",
      recommendation: "Check API configuration."
    };
  }
}
