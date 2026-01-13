
import { GoogleGenAI, Type } from "@google/genai";
import { StudentData, Weights } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getLearningHint = async (
  students: StudentData[],
  currentWeights: Weights,
  accuracy: number
) => {
  const modelName = 'gemini-3-flash-preview';
  
  const prompt = `
    I am playing a "Human Neural Network" game. 
    The goal is to classify if students pass (1) or fail (0) based on Classes Attended (CA) and Homework (HW).
    Formula: (CA * CA_W) + (HW * HW_W) + BW = Score. If Score > 0.5, Predicted = 1.
    
    Current Weights:
    CA_W: ${currentWeights.ca_w}
    HW_W: ${currentWeights.hw_w}
    BW (Bias): ${currentWeights.bw}
    Current Accuracy: ${accuracy}%
    
    Data: ${JSON.stringify(students)}
    
    Provide a short (max 2-3 sentences), encouraging educational hint explaining what the player should try next. 
    Use neural network terminology like 'gradient', 'bias', 'weight importance', or 'activation' in a simple way.
    If accuracy is 100%, congratulate them and explain why these weights work.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Keep experimenting with the weights! Try increasing the Bias (BW) if too many people are failing, or decrease it if too many are passing.";
  }
};
