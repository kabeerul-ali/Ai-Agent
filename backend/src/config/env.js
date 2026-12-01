import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

// Resolve .env from the backend folder, independent of the terminal's working directory.
const envPath = fileURLToPath(new URL("../../.env", import.meta.url));
const result = dotenv.config({ path: envPath });

if (result.error && result.error.code !== "ENOENT") {
  console.error("Failed to load backend .env:", result.error.message);
}

process.env.OLLAMA_BASE_URL ||= "http://127.0.0.1:11434";
process.env.OLLAMA_MODEL ||= "llama3.2:1b";
