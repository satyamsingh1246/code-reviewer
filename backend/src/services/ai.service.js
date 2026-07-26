const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_API_KEY,
});

async function generateContent(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,
    systemInstructions: `You are a code reviewer,who have an expertise in development.
    you look for the code and find the problems and suggest the solution to the developer.
    
    you always try to find the best solution for the developer and also try to make the code more efficient and clean.`,
  });

  return response.text;
}

module.exports = generateContent;
