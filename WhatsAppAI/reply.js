/**
 * ============================================================
 *  WhatsApp AI Auto-Reply Bot
 *  Stack : Playwright + Ollama (Gemma 3) — 100% Free
 * ============================================================
 */

const { chromium } = require("playwright");
const fetch = require("node-fetch");
const path = require("path");

// Safe sleep — never crashes
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ─────────────────────────────────────────────
//  CONFIG
// ─────────────────────────────────────────────
const CONFIG = {
  TARGET_CHATS:  [
    "❤️Hus❤️",           // Only this chat
  ],
  OLLAMA_URL:    "http://localhost:11434/api/generate",
  OLLAMA_MODEL:  "gemma3:4b",
  PROFILE_DIR:   path.resolve(__dirname, "whatsapp-profile"),
  POLL_INTERVAL: 3000,
  MAX_HISTORY:   10,  // remember last 10 messages per chat
};

// ─────────────────────────────────────────────
//  Conversation history per chat
// ─────────────────────────────────────────────
const chatHistory = {};
CONFIG.TARGET_CHATS.forEach(c => chatHistory[c] = []);

// ─────────────────────────────────────────────
//  Get AI reply from Ollama with history
// ─────────────────────────────────────────────
async function getAIReply(chatName, newMessage) {
  console.log(`\n🤖 Asking Ollama: "${newMessage}"`);

  // Add new message to history
  chatHistory[chatName].push({ role: "user", content: newMessage });

  // Keep only last MAX_HISTORY messages
  if (chatHistory[chatName].length > CONFIG.MAX_HISTORY) {
    chatHistory[chatName] = chatHistory[chatName].slice(-CONFIG.MAX_HISTORY);
  }

  const prompt = `A person on WhatsApp sent you this message: "${newMessage}"

Reply naturally in 1 sentence only. Reply directly to what they said. Do not change topic.`;

  try {
    const res = await fetch(CONFIG.OLLAMA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: CONFIG.OLLAMA_MODEL,
        prompt: prompt,
        stream: false,
        options: { temperature: 0.8, num_predict: 150 },
        system: `You are replying to a WhatsApp message as a real person.
- ONLY reply to exactly what was asked
- Never change the topic
- Keep it 1 sentence
- Be natural and warm
- Same language as the message
- Never say you are AI`,
      }),
    });

    const data = JSON.parse(await res.text());
    let reply = data.response?.trim() || data.message?.content?.trim() || "";

    // Clean up reply — remove "You:" prefix if model adds it
    reply = reply.replace(/^(You:|Assistant:|Bot:)/i, "").trim();

    if (!reply) {
      console.warn("⚠️ Empty reply from Ollama");
      return null;
    }

    // Save reply to history
    chatHistory[chatName].push({ role: "assistant", content: reply });

    console.log(`✅ AI Reply: "${reply}"`);
    return reply;

  } catch (err) {
    console.error("❌ Ollama error:", err.message);
    return null;
  }
}

// ─────────────────────────────────────────────
//  Get latest INCOMING message
// ─────────────────────────────────────────────
async function getLatestIncomingMessage(page) {
  try {
    return await page.evaluate(() => {
      const selectors = [
        "div.message-in .selectable-text span[dir]",
        'div[class*="message-in"] span[dir]',
        "div.message-in .copyable-text span[dir]",
      ];
      for (const sel of selectors) {
        const els = document.querySelectorAll(sel);
        if (els.length > 0) {
          const text = els[els.length - 1].innerText?.trim();
          if (text) return text;
        }
      }
      const allRows = document.querySelectorAll("div[class*='message-']");
      for (let i = allRows.length - 1; i >= 0; i--) {
        if (!allRows[i].className.includes("message-out")) {
          const span = allRows[i].querySelector("span[dir]");
          if (span?.innerText?.trim()) return span.innerText.trim();
        }
      }
      return null;
    });
  } catch { return null; }
}

// ─────────────────────────────────────────────
//  Send reply
// ─────────────────────────────────────────────
async function sendReply(page, reply) {
  try {
    const inputSelectors = [
      'div[aria-label="Type a message"]',
      'div[data-testid="conversation-compose-box-input"]',
      'div[contenteditable="true"][data-tab="10"]',
      'footer div[contenteditable="true"]',
    ];
    let inputBox = null;
    for (const sel of inputSelectors) {
      inputBox = await page.$(sel);
      if (inputBox) break;
    }
    if (!inputBox) { console.error("❌ Input box not found"); return; }
    await inputBox.click();
    await sleep(500);
    await inputBox.fill(reply);
    await sleep(800);
    await page.keyboard.press("Enter");
    await sleep(1000);
    console.log(`📤 Sent: "${reply}"\n`);
  } catch (err) {
    console.error("❌ Send error:", err.message);
  }
}

// ─────────────────────────────────────────────
//  Open specific chat
// ─────────────────────────────────────────────
async function openChat(page, chatName) {
  try {
    const searchBox = await page.$('div[aria-label="Search input textbox"]');
    if (searchBox) {
      await searchBox.click();
      await page.keyboard.press("Control+a");
      await page.keyboard.press("Backspace");
      await page.keyboard.type(chatName);
      await sleep(2000);
    }
    const chat = await page.waitForSelector(`span[title="${chatName}"]`, { timeout: 8000 });
    if (chat) { await chat.click(); await sleep(2000); return true; }
  } catch {
    try {
      const spans = await page.$$("span[title]");
      for (const span of spans) {
        const title = await span.getAttribute("title");
        if (title && title.trim() === chatName.trim()) {
          await span.click();
          await sleep(2000);
          return true;
        }
      }
    } catch (e) {}
  }
  return false;
}

// ─────────────────────────────────────────────
//  MAIN
// ─────────────────────────────────────────────
async function startBot() {
  console.log("═".repeat(50));
  console.log("  WhatsApp AI Bot — Ollama + Gemma 3 (Free)");
  console.log("═".repeat(50));
  console.log(`🎯 Chats : ${CONFIG.TARGET_CHATS.join(" | ")}`);
  console.log(`🧠 Model  : ${CONFIG.OLLAMA_MODEL}`);
  console.log("═".repeat(50));

  const browser = await chromium.launchPersistentContext(CONFIG.PROFILE_DIR, {
    headless: false,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
    viewport: { width: 1280, height: 800 },
  });

  // Use existing page, close extras
  let page;
  const allPages = browser.pages();
  if (allPages.length > 0) {
    page = allPages[0];
    for (let i = 1; i < allPages.length; i++) await allPages[i].close();
  } else {
    page = await browser.newPage();
  }

  await page.goto("https://web.whatsapp.com", { waitUntil: "domcontentloaded" });
  console.log("\n🌐 WhatsApp Web opened.");
  console.log("⏳ Waiting for WhatsApp to load...");

  try {
    await page.waitForSelector('div[aria-label="Chat list"]', { timeout: 120000 });
    console.log("✅ WhatsApp loaded!\n");
  } catch {
    console.error("❌ Timeout. Retry.");
    await browser.close();
    return;
  }

  console.log(`👂 Monitoring: ${CONFIG.TARGET_CHATS.join(" | ")}\n`);

  const lastMessages = {};
  CONFIG.TARGET_CHATS.forEach(c => lastMessages[c] = null);

  let isReplying = false;
  let pollCount  = 0;

  while (true) {
    try {
      if (!isReplying) {
        for (const chatName of CONFIG.TARGET_CHATS) {
          const opened = await openChat(page, chatName);
          if (!opened) { console.warn(`⚠️ Could not open: ${chatName}`); continue; }

          const latest = await getLatestIncomingMessage(page);

          if (pollCount % 10 === 0) {
            console.log(`🔄 [${chatName}] latest: "${latest || "none"}"`);
          }

          if (latest && latest !== lastMessages[chatName]) {
            console.log(`📩 [${chatName}] New: "${latest}"`);
            lastMessages[chatName] = latest;
            isReplying = true;
            const reply = await getAIReply(chatName, latest);
            if (reply) await sendReply(page, reply);
            isReplying = false;
          }
        }
        pollCount++;
      }
    } catch (err) {
      console.error("⚠️ Loop error:", err.message);
      isReplying = false;
    }
    await sleep(CONFIG.POLL_INTERVAL);
  }
}

startBot().catch((err) => {
  console.error("💥 Fatal:", err);
  process.exit(1);
});
