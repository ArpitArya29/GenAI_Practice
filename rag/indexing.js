import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf"
import { OpenAIEmbeddings } from "@langchain/openai"
import { QdrantVectorStore } from "@langchain/qdrant"
import dotenv from "dotenv"

dotenv.config({
    path: "../.env"
})

const OPENROUTER_MODEL = "openai/text-embedding-3-small";
const OPENROUTER_URL = "https://openrouter.ai/api/v1";

const GEMINI_MODEL = "gemini-embedding-001";
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/openai/";

const API_KEY = process.env.OPENROUTER_KEY;

async function generateVectorEmbeddingsForFile(filePath) {
    // Load the pdf file content as document for creating embeddings
    const loader = new PDFLoader(filePath);
    const document = await loader.load(); // Already chunks data page-by-page

    console.log(document.length); 
    
    // Initialize the embedding model
    const embeddings = new OpenAIEmbeddings({
        apiKey: API_KEY,
        model: OPENROUTER_MODEL,
        batchSize: 80,
        configuration: {
            baseURL: OPENROUTER_URL
        }
    })

    console.log(embeddings.batchSize);
    
    // Initialize the quadrant store for storing vector embeddings
    const vectorStore = await QdrantVectorStore.fromExistingCollection(
        embeddings, // use this embedding model
        {
            url: 'http://localhost:6333',
            collectionName: 'ragDB'
        }
    )

    // adding documents into the vector store (all the chunking things has been done internally)
    await vectorStore.addDocuments(document)

    // Note:-
    // All the things are connnected
    // Process: 
    // 1. add the document using document loader
    // 2. Create the OpenAI embedding instance
    // 3. Initialize the vectorStore passing embedding model and the configuration of our vector db
    // 4. add the documents in the vector store
    // All the things have been performed, the document is being chuncked and vector embeddings created(by the embedding model that we provided) and the vector is saved when we call vectorStore.addDocuments(document) 

    console.log("Documents Indexed...");
}

generateVectorEmbeddingsForFile("./data_structure.pdf")