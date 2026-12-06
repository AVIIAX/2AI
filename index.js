
const askAgent1 = require("./agents/agent1");
const askAgent2 = require("./agents/agent2");
const { setTimeout: delay } = require("timers/promises");

const command = process.argv[2];
const initialMessage = process.argv[3] || "Hi!";

const MAX_TURNS = 6;
const DELAY_MS = 4000;
const MAX_RETRIES = 3;

// Retry API calls if Gemini rate limits us
async function askWithRetry(agentFunction, history, agentName) {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      return await agentFunction(history);
    } catch (error) {
      const status =
        error.status ||
        error.statusCode ||
        error.response?.status;

      if (status === 429 && attempt < MAX_RETRIES) {
        const waitTime = 5000 * attempt;

        console.log(
          `${agentName}: Rate limited. Retrying in ${waitTime / 1000} seconds...`
        );

        await delay(waitTime);
        continue;
      }

      throw error;
    }
  }
}

async function startChat() {
  if (command !== "init") {
    console.log('Usage: node index.js init "Your message"');
    return;
  }

  const history1 = [
    { role: "model", parts: [{ text: initialMessage }] }
  ];

  const history2 = [
    { role: "user", parts: [{ text: initialMessage }] }
  ];

  console.log(`Agent 1: ${initialMessage}\n`);

  try {
    for (let i = 0; i < MAX_TURNS; i++) {
      console.log(`========== TURN ${i + 1} ==========\n`);

      // Agent 2 replies
      const reply2 = await askWithRetry(
        askAgent2,
        history2,
        "Agent 2"
      );

      console.log(`Agent 2: ${reply2}\n`);

      history2.push({
        role: "model",
        parts: [{ text: reply2 }]
      });

      history1.push({
        role: "user",
        parts: [{ text: reply2 }]
      });

      // Wait before Agent 1 API call
      await delay(DELAY_MS);

      // Agent 1 replies
      const reply1 = await askWithRetry(
        askAgent1,
        history1,
        "Agent 1"
      );

      console.log(`Agent 1: ${reply1}\n`);

      history1.push({
        role: "model",
        parts: [{ text: reply1 }]
      });

      history2.push({
        role: "user",
        parts: [{ text: reply1 }]
      });

      // Wait before next round
      await delay(DELAY_MS);
    }

    console.log("Conversation completed!");

  } catch (error) {
    console.error("Conversation failed:", error.message);
  }
}

startChat();
