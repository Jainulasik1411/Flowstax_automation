/**
 * ============================================================
 *  Claude Bug Bot — CodeStax Auto Bug Logger
 *  Stack : Claude AI + Playwright
 *  Login : ws.codestax.ai
 * ============================================================
 */

const { chromium } = require("playwright");
const fetch = require("node-fetch");
const readline = require("readline");

// ─────────────────────────────────────────────
//  CONFIG
// ─────────────────────────────────────────────
const CONFIG = {
  CODESTAX_URL:   "https://ws.codestax.ai/index.php/login",
  SAVE_URL:       "https://ws.codestax.ai/index.php/tasks/save",
  USERNAME:       "asik@codestax.ai",
  PASSWORD:       "Alhamdulilah@14",
  PROJECT_ID:     12,
  MILESTONE_ID:   11,
  SPRINT_ID:      26,
  ASSIGNEE_ID:    42,   // Janani Priya T
  CLAUDE_API_URL: "https://api.anthropic.com/v1/messages",
  CLAUDE_MODEL:   "claude-sonnet-4-20250514",
};

// ─────────────────────────────────────────────
//  Ask Claude to analyze bug description
// ─────────────────────────────────────────────
async function analyzeBug(description) {
  console.log("\n🤖 Claude is analyzing the bug...");

  const response = await fetch(CONFIG.CLAUDE_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: CONFIG.CLAUDE_MODEL,
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: `You are a QA bug logging assistant. Analyze this bug and return ONLY a JSON object with these fields:
{
  "title": "short bug title (max 10 words)",
  "description": "clear detailed description",
  "steps": "step by step reproduction steps",
  "expected": "expected behavior",
  "actual": "actual behavior",
  "severity": "Critical | High | Medium | Low",
  "priority": "Urgent | High | Normal | Low"
}

Bug reported: "${description}"

Return ONLY the JSON, no extra text.`,
        },
      ],
    }),
  });

  const data = await response.json();
  const text = data.content[0].text.trim();

  // Strip markdown if present
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

// ─────────────────────────────────────────────
//  Log bug to CodeStax via Playwright
// ─────────────────────────────────────────────
async function logBugToCodeStax(bugData) {
  console.log("\n🌐 Opening CodeStax...");

  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  // ── Login ──────────────────────────────────
  await page.goto(CONFIG.CODESTAX_URL);
  await page.fill('input[name="email"]', CONFIG.USERNAME);
  await page.fill('input[name="password"]', CONFIG.PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForNavigation();
  console.log("✅ Logged in!");

  // ── Navigate to task save ──────────────────
  await page.goto(CONFIG.SAVE_URL);
  await page.waitForLoadState("networkidle");

  // ── Fill bug form ──────────────────────────
  await page.selectOption('select[name="project_id"]',    String(CONFIG.PROJECT_ID));
  await page.selectOption('select[name="milestone_id"]',  String(CONFIG.MILESTONE_ID));
  await page.selectOption('select[name="sprint_id"]',     String(CONFIG.SPRINT_ID));
  await page.selectOption('select[name="assigned_to"]',   String(CONFIG.ASSIGNEE_ID));

  await page.fill('input[name="title"]',       bugData.title);
  await page.fill('textarea[name="description"]',
    `${bugData.description}\n\nSteps:\n${bugData.steps}\n\nExpected: ${bugData.expected}\nActual: ${bugData.actual}`
  );

  await page.selectOption('select[name="severity"]', bugData.severity);
  await page.selectOption('select[name="priority"]', bugData.priority);

  // ── Submit ─────────────────────────────────
  await page.click('button[type="submit"]');
  await page.waitForTimeout(2000);

  console.log("✅ Bug logged successfully in CodeStax!");
  console.log(`   Title    : ${bugData.title}`);
  console.log(`   Severity : ${bugData.severity}`);
  console.log(`   Priority : ${bugData.priority}`);
  console.log(`   Assigned : Janani Priya T`);

  await browser.close();
}

// ─────────────────────────────────────────────
//  Main — take input from terminal
// ─────────────────────────────────────────────
async function main() {
  console.log("═".repeat(55));
  console.log("   Claude Bug Bot — CodeStax Auto Logger");
  console.log("═".repeat(55));

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("\n📝 Describe the bug: ", async (input) => {
    rl.close();

    if (!input.trim()) {
      console.log("❌ No input provided.");
      return;
    }

    try {
      // Step 1: Claude analyzes
      const bugData = await analyzeBug(input);
      console.log("\n📋 Bug Details:");
      console.log(JSON.stringify(bugData, null, 2));

      // Step 2: Log to CodeStax
      await logBugToCodeStax(bugData);

    } catch (err) {
      console.error("❌ Error:", err.message);
    }
  });
}

main();
