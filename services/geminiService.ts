import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Alert, Task } from "../types";

// Initialize Gemini
// Note: In a real production app, ensure API_KEY is set in environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const MODEL_FLASH = 'gemini-2.5-flash';

export const analyzeRiskWithAI = async (alert: Alert, contextTasks: Task[]): Promise<string> => {
  try {
    const prompt = `
      You are an expert Construction Project Manager AI assistant.
      
      Analyze the following risk alert and provide a solution strategy.
      
      Alert Title: ${alert.title}
      Alert Description: ${alert.description}
      Risk Level: ${alert.level}
      Source: ${alert.source}
      
      Current relevant tasks context:
      ${contextTasks.filter(t => t.status === 'in-progress' || t.status === 'delayed').map(t => `- ${t.name} (${t.progress}%)`).join('\n')}
      
      Please provide:
      1. Root Cause Analysis (Likely reasons based on construction knowledge).
      2. Immediate Mitigation Actions.
      3. Impact on Schedule (Estimate).
      4. Resource Adjustment Suggestion.

      Keep the response concise, professional, and formatted in Markdown.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: prompt,
    });

    return response.text || "AI analysis unavailable.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: Unable to connect to AI service for analysis. Please check your network or API key.";
  }
};

export const generateScheduleOptimization = async (tasks: Task[]): Promise<string> => {
  try {
    const prompt = `
      You are an expert Construction Scheduler.
      
      Review the following project schedule tasks and identify optimization opportunities or risks.
      
      Tasks:
      ${JSON.stringify(tasks, null, 2)}
      
      Identify:
      1. Critical Path bottlenecks.
      2. Tasks that are delayed and their downstream impact.
      3. Suggestions to recover time (e.g., "Increase manpower on Task X", "Parallel processing for Task Y and Z").
      
      Output the result as a concise actionable list in Markdown.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: prompt,
    });

    return response.text || "Optimization analysis unavailable.";
  } catch (error) {
    console.error("Gemini Schedule Error:", error);
    return "Error: Unable to generate schedule optimization.";
  }
};
