
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { AnalysisResult, WeatherStats } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Analyze a balcony/space image to suggest crops, considering local weather
export const analyzeUrbanSpace = async (base64Image: string, locationStr: string, weather: WeatherStats): Promise<AnalysisResult> => {
  const model = "gemini-2.5-flash"; 

  const prompt = `
    You are an expert urban agronomist for Ho Chi Minh City.
    Analyze this image of a potential urban planting space (balcony, rooftop, window).
    
    CONTEXT:
    - User Location: ${locationStr}
    - Current Weather: ${weather.temp}°C, ${weather.humidity}% Humidity, AQI ${weather.aqi}, UV Index ${weather.uvIndex}.
    - Forecast: ${weather.forecast}

    TASK:
    1. Analyze the image for sunlight exposure and space availability.
    2. Combine visual data with the provided weather context to recommend the BEST crops.
       (e.g., if humid + shade -> suggest ferns/leafy greens; if sunny + hot -> peppers/herbs).

    Return the response as a valid JSON object with NO markdown formatting, NO backticks.
    Structure:
    {
      "sunlight": "string description (e.g. Partial Shade, Direct Sun)",
      "spaceType": "string (Balcony, Rooftop, Indoor)",
      "recommendations": [
        {
          "name": "Crop Name",
          "difficulty": "Easy" | "Medium" | "Hard",
          "harvestTime": "string duration",
          "confidence": number (0-100),
          "reason": "short explanation linking weather + space (e.g. 'Thrives in high humidity and partial shade')",
          "kitPrice": number (estimated kit price in VND)
        }
      ]
    }
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image
            }
          },
          { text: prompt }
        ]
      }
    });

    const text = response.text || "{}";
    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJson) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      sunlight: "Unknown (Analysis Failed)",
      spaceType: "Balcony",
      recommendations: [
        { name: "Thai Basil", difficulty: "Easy", harvestTime: "30 days", confidence: 90, reason: "Hardy in HCMC heat.", kitPrice: 45000 },
        { name: "Chili Peppers", difficulty: "Easy", harvestTime: "60 days", confidence: 85, reason: "Loves sun.", kitPrice: 50000 },
        { name: "Bok Choy", difficulty: "Medium", harvestTime: "45 days", confidence: 70, reason: "Needs shade.", kitPrice: 40000 }
      ]
    };
  }
};

export const getCropUsageTip = async (cropName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Give me a one-sentence tip on how to use fresh ${cropName} in Vietnamese cuisine.`
    });
    return response.text || `Enjoy your fresh ${cropName}!`;
  } catch (e) {
    return `Fresh ${cropName} is great in salads or soups!`;
  }
};

export const visualizePlantInSpace = async (base64Image: string, plantName: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          { text: `Edit this image to show a potted ${plantName} plant placed naturally in the scene. Ensure realistic lighting, shadow and perspective so it looks like it really belongs there.` }
        ]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Visualization Error:", error);
    return null;
  }
};
