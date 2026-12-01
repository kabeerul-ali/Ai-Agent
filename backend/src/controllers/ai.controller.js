
import { generateResponse } from "../services/ai.service.js";

export const chat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        success: false,
        message: "Message is required"
      });
    }

    const reply = await generateResponse(message);

    res.json({
      success: true,
      reply
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "AI response failed",
      error: error.message
    });
  }
};
