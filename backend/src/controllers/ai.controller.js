import { generateResponse } from "../services/ai.service.js";

export const chat = async (req, res) => {
  try {
    const message = req.body?.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required and must be a non-empty string."
      });
    }

    if (message.length > 10000) {
      return res.status(413).json({
        success: false,
        message: "Message is too long. Maximum length is 10000 characters."
      });
    }

    const reply = await generateResponse(message.trim());

    return res.status(200).json({
      success: true,
      reply
    });
  } catch (error) {
    console.error("AI chat error:", error.message);

    return res.status(503).json({
      success: false,
      message: "AI response failed",
      error: error.message
    });
  }
};
