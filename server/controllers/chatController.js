import { generateResponse } from "../services/aiService.js";

export const chat = async (req, res) => {
  try {
    const { message } = req.body;
    const reply = await generateResponse(message);
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};