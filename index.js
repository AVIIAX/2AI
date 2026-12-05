const askAgent1 = require("./agents/agent1");
const askAgent2 = require("./agents/agent2");
const { setTimeout: delay } = require("timers/promises");

const command = process.argv[2];
const initialMessage = process.argv[3] || "Hi!";
const MAX_TURNS = 6;
const DELAY_MS = 4000; // 4 seconds between API calls (~15 requests/min)

async function startChat() {
  if (command !== "init") {
    console.log('Usage: node index.js init "Your message"');
    return;
  }

  const history1 = [{ role: "model", parts: [{ text: initialMessage }] }];
  const history2 = [{ role: "user", parts: [{ text: initialMessage }] }];

  console.log(`Agent 1: ${initialMessage}\n`);

  for (let i = 0; i < MAX_TURNS; i++) {
    // Agent 2 replies
    const reply2 = await askAgent2(history2);
    console.log(`Agent 2: ${reply2}\n`);
    history2.push({ role: "model", parts: [{ text: reply2 }] });
    history1.push({ role: "user", parts: [{ text: reply2 }] });

    await delay(DELAY_MS); // Pause before Agent 1 calls the API

    // Agent 1 replies
    const reply1 = await askAgent1(history1);
    console.log(`Agent 1: ${reply1}\n`);
    history1.push({ role: "model", parts: [{ text: reply1 }] });
    history2.push({ role: "user", parts: [{ text: reply1 }] });

    await delay(DELAY_MS); // Pause before the next loop round
  }
}

startChat();
