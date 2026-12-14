import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config({
    path: "../.env",
});

const API_KEY = process.env.GEMINIAPI_KEY;

const client = new GoogleGenAI({
    apiKey: API_KEY,
});

async function main(params) {
    console.log("Calling agent...");
    
    const response = await client.interactions.create({
        model: 'gemini-4-hydrogen',
        input: 'Hey, how are you',
    });

    console.log(response.output_text);
}

main();