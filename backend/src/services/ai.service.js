import "./../config/env.js";
import axios from "axios";

const ollamaBaseUrl = process.env.OLLAMA_BASE_URL.replace(/\/+$/, "");
const ollamaModel = process.env.OLLAMA_MODEL;

const ollama = axios.create({
  baseURL: ollamaBaseUrl,
  timeout: 120000,
  headers: {
    "Content-Type": "application/json"
  }
});

export const generateResponse = async (message) => {
  if (!ollamaBaseUrl || !ollamaModel) {
    throw new Error("Ollama configuration missing. Check backend/.env");
  }

  try {
    const response = await ollama.post("/api/chat", {
      model: ollamaModel,
      messages: [
        {
          role: "system",
          content: "You are Kabeer AI, a helpful personal AI assistant. Reply clearly, accurately, and in the same language as the user."
        },
        {
          role: "user",
          content: message
        }
      ],
      stream: false
    });

    const reply = response.data?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      throw new Error("Ollama returned an empty response");
    }

    return reply.trim();
  } catch (error) {
    if (error.code === "ECONNREFUSED") {
      throw new Error(`Cannot connect to Ollama at ${ollamaBaseUrl}. Start Ollama and make sure it is running.`);
    }

    if (error.code === "ECONNABORTED") {
      throw new Error("Ollama request timed out. Try again or use a smaller model.");
    }

    if (error.response?.status === 404) {
      throw new Error(`Ollama model "${ollamaModel}" not found. Run: ollama pull ${ollamaModel}`);
    }

    throw new Error(error.response?.data?.error || error.message || "Ollama request failed");
  }
};
