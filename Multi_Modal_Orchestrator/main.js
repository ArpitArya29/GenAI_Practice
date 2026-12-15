import Anthropic from "@anthropic-ai/sdk";
import dotenv from "dotenv";
import { callOpenRouter } from "./Models/openRouterModel.js";
import { callGemini } from "./Models/geminiAi.js";

dotenv.config({
    path: "../.env",
});

const claude = new Anthropic({
    apiKey: process.env.OPENROUTER_KEY,
    baseURL: "https://openrouter.ai/api",
});

async function main(prompt = "") {
    try {
        // const openRouterResponse = await callOpenRouter(prompt);
        // const geminiResponse = await callGemini(prompt);

        const [openRouterResponse, geminiResponse] = await Promise.all([
            callOpenRouter(prompt),
            callGemini(prompt)
        ]);

        console.log("OpenRouter Response:-\n", openRouterResponse);
        console.log("------------------------------------------------------");
        
        console.log("Gemini Response:-\n", geminiResponse);
        console.log("------------------------------------------------------");
        
        
        const claudeResponse = await claude.messages.create({
            model: "anthropic/claude-sonnet-4.5",
            max_tokens: 1024,
            system: `
            You are an expert independent AI content reviewer. Your task is to filter out the appropriate responses between multiple responses and provide an output that has the complete contrast of both the responses including only the necessary information and which is free from any irrelevent information.

            Your Task:
            Evaluate both the responses based on-
            1. Factual Correctness
            2. Clarity
            3. Relevance
            4. Completeness

            Identify which response is better, if both the responses have some useful information, synthesis their strengths into one final response

            Rule:
            Analyze both the responses, and provive a resultant best output which is in limited tokens of about 1000 tokens. Prepare your final response according to that, such that all the most important parts of the responses and included and the response may be not too long
            `,
            messages: [
                {
                    role: 'user', 
                    content: `
                        User Query: 
                        ${prompt}

                        Response A: 
                        ${openRouterResponse}

                        Response B:
                        ${geminiResponse}

                        Evaluate both the responses and provide the best possible answer
                    `
                        
                }
            ]
        });

        const filteredResponse = claudeResponse.content
                                .filter( block => block.type === "text")
                                .map( block => block.text )
                                .join("/n");

        console.log("The best filtered answer: ", filteredResponse);
        
    } catch (error) {
        console.log("Error generating response", error);
    }
}

const USER_PROMPT = "For a fresher in tech, is it worth to completely rely of AI";

// const USER_PROMPT = "What is the meaning of life?";

main(USER_PROMPT);