getToken = require('../utils/authToken')


const apiKey = await getToken();
const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=${apiKey}`;

async function askAgent1(history) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: "You are Agent 1. Keep your replies concise and conversational." }]
      },
      contents: history
    })
  });

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}

module.exports = askAgent1;
