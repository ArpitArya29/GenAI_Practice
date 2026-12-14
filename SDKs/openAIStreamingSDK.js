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
    
    const stream = await openAI.responses.create({
        model: "openrouter/free",
        stream: true,
        input: "Write a short story of little red riding hood in about 50 words"
    })

    // console.log(response.output_parsed);

    for await(const event of stream) {
        // if(event.delta && event.delta !== undefined) {  // this is also giving the thinking process
        //     process.stdout.write(event.delta);
        // }

        // The above code sample is giving the thinking process output too
        // So, we filter out the output as if it was the output data, not the thinking data
        if(event.type === "response.output_text.delta") {
            process.stdout.write(event.delta);
        }
    }
}

main()
