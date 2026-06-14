const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateResponse(prompt) {
  try {
    console.log("PROMPT RECEIVED:", prompt);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    console.log(
      "FULL GEMINI RESPONSE:",
      JSON.stringify(response, null, 2)
    );

    return response.text;
  } catch (error) {
    console.error("GEMINI ERROR:", error);

    throw error;
  }
}

module.exports = {
  generateResponse,
};