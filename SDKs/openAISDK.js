import OpenAI from "openai";
import  dotenv  from "dotenv";

dotenv.config({
    path: "../.env",
});

const API_KEY = process.env.OPENROUTER_KEY;

const openAI = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: API_KEY
});

async function main() {
    console.log("Calling agent...");
    
    const response = await openAI.responses.create({
        model: "openrouter/free",
        input: "Hey, how are you?"
    })

    console.log(response.output_text);
}

main()
