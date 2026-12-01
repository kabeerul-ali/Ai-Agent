import "./config/env.js";

import express from "express";
import cors from "cors";
import aiRoutes from "./routes/ai.routes.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Kabeer AI Agent Backend Running",
    model: process.env.OLLAMA_MODEL
  });
});

app.use("/api/v1/ai", aiRoutes);

app.use((err, _req, res, _next) => {
  console.error("Unhandled server error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.status === 400 ? "Invalid request body" : "Internal server error"
  });
});

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`Kabeer AI Server running on port ${PORT}`);
  console.log(`Ollama URL: ${process.env.OLLAMA_BASE_URL}`);
  console.log(`Ollama Model: ${process.env.OLLAMA_MODEL}`);
});
