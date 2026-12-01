
import axios from "axios";

const ollama = axios.create({
  baseURL: process.env.OLLAMA_BASE_URL,
  timeout: 120000
});

export const generateResponse = async (message) => {
  const response = await ollama.post("/api/chat", {
    model: process.env.OLLAMA_MODEL,
    messages: [
      {
        role: "system",
        content: "You are Kabeer AI, a helpful personal AI assistant. Reply clearly and accurately."
      },
      {
        role: "user",
        content: message
      }
    ],
    stream: false
  });

  return response.data.message.content;
};
