import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

async function testGemini() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Introduce David Tandel in one sentence."
    });

    console.log("Gemini API Connected!");
    console.log(response.text);

  } catch (error) {
    console.error("API Error:", error);
  }
}

testGemini();
