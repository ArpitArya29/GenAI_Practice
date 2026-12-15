import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config({
    path: "../.env",
});

const API_KEY = process.env.OPENROUTER_KEY;

const openAi = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: API_KEY,
});

export const callOpenRouter = async(userPrompt) => {
    console.log("Calling OpenRouter Model");
    
    const response = await openAi.responses.create({
        model: "openrouter/free",
        input: userPrompt,
    });

    return response.output_text;
}