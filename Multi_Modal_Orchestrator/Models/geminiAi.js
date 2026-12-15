import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config({
    path: "../.env",
});

const API_KEY = process.env.GEMINIAPI_KEY;

const client = new GoogleGenAI({
    apiKey: API_KEY,
});

export const callGemini = async(userPrompt) => {
    console.log("Calling gemini Model");
    
    const response = await client.interactions.create({
        model: 'gemini-2.5-flash',
        input: userPrompt,
    });

    return response.output_text;
}