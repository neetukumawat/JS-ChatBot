import ai from "../config/ai.js"; 

const history = [];

export const generateResponse = async (userMessage) => {
  history.push({
    role: "user",
    parts: [{ text: userMessage }],
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: history,
    config: {
      systemInstruction:
        "You are a javascript instructor. Answer simply. with examples if needed. ",
    },
  });

  return response.text;
};