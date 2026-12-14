import OpenAI from "openai";
import  dotenv  from "dotenv";

import { z } from "zod";
import { zodTextFormat } from "openai/helpers/zod";

dotenv.config({
    path: "../.env",
});

const RiskSchema = z.object({
    title: z.string().describe("The actual title of the risk"),
    tags: z.array(z.string().describe("3-4 tags for this risk")),
    score: z.number().min(1).max(5).describe("Risk level out of 5"),
});

const outputSchema = z.object({
    risks: z.array(RiskSchema).describe("Array of risks"),
});

const API_KEY = process.env.OPENROUTER_KEY;

const openAI = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: API_KEY
});

async function main() {
    console.log("Calling agent...");
    
    const response = await openAI.responses.parse({
        model: "openrouter/free",
        text: {
            format: zodTextFormat(outputSchema, "risks"),
        },
        input: `
            Extract the risk from the following document

            Document:
            Vendor agreement, 12 March 2026. Acme Cloud will host customer data in a single region. Backups run weekly. If Acme misses the 99.5% uptime target for two months in a row, the customer may terminate with 15 days' notice. Acme's liability for data loss is capped at the fees paid in the previous month.

            Please list any risks that you find in this document above
        `
    })

    console.log(response.output_parsed);
}

main()
