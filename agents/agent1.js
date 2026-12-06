const getToken = require('../utils/authToken');

async function askAgent1(history) {
  const token = await getToken();
  const apiKey = token.value
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: "" }]
      },
      contents: history
    })
  });

  const data = await response.json();
  if (!response.ok || !data.candidates) {
    throw new Error(`Agent 1 API Error (${response.status}): ${JSON.stringify(data)}`);
  }
  return data.candidates[0].content.parts[0].text;
}

module.exports = askAgent1;
