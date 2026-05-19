# Can AI Validate AI? I Used Claude to Test ChatGPT's Consistency

## I asked ChatGPT the same questions three times. The results? Let's just say AI is more creative than you'd think.

---

If you've spent any decent amount of time using ChatGPT, you've probably noticed something weird. Ask it the same question twice, and you might get... well, not quite the same answer. 

I've been curious about this for a while. I mean, we're trusting AI with actual code, documentation, real decisions — but how consistent is it really? Does it give you the same answer every time, or does it just wing it?

So I decided to run an experiment. Test it properly. See what actually happens when you ask ChatGPT the exact same thing multiple times.

Spoiler: It didn't go the way I planned. But honestly, what I learned was way more interesting.

Here's what I'll cover:

- How I tried (and failed) to automate ChatGPT testing
- Why browser automation is harder than it looks
- How I ended up using one AI to validate another AI
- What happened when I tested three different question types
- And what this actually tells us about trusting AI

Let's get into it.

---

## The Plan: Automate the Whole Thing

So here's what I wanted to do.

Write a Python script. Use Playwright. Open ChatGPT automatically. Ask the same question 3 times. Compare responses. Done.

I mean, I automate browser tests all the time. How hard could this be?

I set everything up:

```
ai_validator/
├── chatgpt_automation.py
├── requirements.txt
├── setup.bat
└── run.bat
```

Wrote the script:

```python
from playwright.sync_api import sync_playwright

page.goto("https://chatgpt.com/")
textarea = page.query_selector('textarea')
textarea.fill("What is the capital of England?")
textarea.press("Enter")

time.sleep(10)
response = page.query_selector('[data-message-author-role="assistant"]')
```

Installed everything:

```bash
pip install playwright
playwright install chromium
```

All good. Ready to roll.

---

## Then Cloudflare Said "Nope"

I ran it.

Browser opens. ChatGPT loads. And then:

**"Verify you are human"**

CAPTCHA. Blocked.

I tried again. Same thing.

Even waited 30 seconds to solve it manually. Didn't matter. Next run? Blocked again.

`[Screenshot: Cloudflare CAPTCHA screen]`

Turns out, ChatGPT uses Cloudflare protection. And Cloudflare is really, really good at detecting bots.

Here's what blocks you:

- **Browser fingerprinting** - knows you're using Playwright
- **Behavioral patterns** - you don't move the mouse like a human
- **IP reputation** - home IPs running automation get flagged fast

My script was basically wearing a giant "I'M A BOT" sign.

So... stuck.

---

## Using AI to Test AI (Because Why Not?)

Then I had a thought.

I'd been using Claude for coding help. And Claude has browser automation built in. Not running from my laptop — running from Anthropic's servers.

What if... Claude could test ChatGPT for me?

I asked: *"Can you open ChatGPT and ask it the same question 3 times?"*

And it worked.

No CAPTCHA. Clean load. ChatGPT opened right up.

So the experiment shifted. Instead of:

"Me writing code to validate AI"

It became:

"AI validating AI"

Which is honestly way cooler.

---

## The Tests: Three Question Types

I decided to test three different kinds of questions. Because if you're gonna do this, might as well go all in.

**Test 1:** Simple fact (one right answer)  
**Test 2:** Technical code (multiple valid answers)  
**Test 3:** Strategic question (pure opinion)

Let's see what happened.

---

## Test 1: "What is the capital of England?"

Easy question. One correct answer. Should be identical every time, right?

### Attempt 1:
`[Screenshot: "London 🇬🇧"]`

### Attempt 2:
`[Screenshot: "London 🇬🇧"]`

### Attempt 3:
`[Screenshot: "London 🇬🇧"]`

**Result: Perfectly identical.**

Same word. Same emoji. Same everything.

For simple facts, ChatGPT is 100% consistent.

Makes sense. There's one answer. AI knows it.

---

## Test 2: "Write Selenium code to click a Submit button"

Now this is where it gets interesting.

There are multiple ways to write this code. All valid. So let's see if ChatGPT picks the same approach.

### Attempt 1:
`[Screenshot: Comprehensive response with Python + Java, 6 different methods, detailed]`

It gave me:
- 4 Python methods
- 2 Java examples  
- JS fallback options
- Full explanations

### Attempt 2:
`[Screenshot: Simpler Python-first approach, WebDriverWait example, practical focus]`

This time:
- Started with WebDriverWait
- Alternative locators (ID, name, text)
- One Java example
- "Pro tip" about JS clicks

### Attempt 3:
`[Screenshot: HTML example first, numbered methods with emojis, beginner-friendly]`

Third try:
- Showed HTML example button first
- 4 methods with emoji bullets (1️⃣2️⃣3️⃣4️⃣)
- Python only, NO Java
- More beginner-focused

**Result: All different. All correct.**

| | Attempt 1 | Attempt 2 | Attempt 3 |
|---|---|---|---|
| Languages | Python + Java | Python + Java | Python only |
| Methods | 6 total | 4 total | 4 total |
| Style | Comprehensive | Practical | Beginner |
| Emojis | None | None | Yes (1️⃣2️⃣3️⃣) |

Same question. Three valid but totally different answers.

It's like asking three developers the same thing. You get three solutions.

---

## Test 3: "How would you validate AI-generated automation code before using it in production?"

Now for the big one. Pure strategy. No single right answer.

### Attempt 1:
`[Screenshot: Testing-focused response - unit tests, integration tests, code review]`

Focused on:
- Unit testing approaches
- Integration testing strategies
- Code review processes
- Security scanning

### Attempt 2:
`[Screenshot: Risk management-focused - risk assessment, human oversight, gradual rollout]`

Focused on:
- Risk categorization
- Human validation workflows
- Gradual deployment
- Monitoring systems

### Attempt 3:
`[Screenshot: Technical validation - static analysis, test coverage, sandbox testing]`

Focused on:
- Static code analysis
- Coverage requirements
- Sandbox environments
- Performance benchmarks

**Result: Completely different angles. All valid.**

Each response took a totally different approach. Like consulting three different experts.

---

## What This Actually Tells Us

After running all these tests, here's the pattern:

```
Facts ────► Code ────► Strategy
(same)    (varies)    (very different)
```

**Simple facts?** AI is perfectly consistent.  
**Technical implementation?** Consistent correctness, varied approach.  
**Strategic questions?** Maximum creativity, all valid.

It's not random. It's intentional.

ChatGPT uses "temperature" — a setting that adds controlled randomness. Makes it feel more human, less robotic.

- **Temperature = 0:** Same output every time (boring)
- **Temperature = 0.7:** Natural variation (what ChatGPT uses)

So when you need exact consistency:
- Use the API with temperature=0
- Test the meaning, not exact words
- Accept that variation is a feature

---

## Why Claude Worked When My Script Failed

Let's talk about why this actually worked.

**Claude's advantages:**
- Different IP (Anthropic's servers, not my house)
- Professional infrastructure (not flagged as suspicious)
- Clean browser profile (no automation fingerprints)

**My script's problems:**
- Home IP (flagged easily)
- Obvious automation patterns
- Playwright signatures everywhere

Lesson: Where you run matters as much as what you run.

---

## Can We Actually Trust AI?

So after all this, can AI validate AI?

**Yes.** But it depends.

**For everyday stuff:** Small variations don't matter. AI is reliable enough.

**For production code:** You need:
- Human review
- Multiple validation sources
- Temperature=0 for consistency
- Proper testing pipelines

**For experiments like this:** Hell yeah. It's fascinating.

---

## What I'd Do Different

If you're building something with AI:

Don't expect word-for-word consistency. Embrace the variation.

Use APIs when possible. Way more reliable than scraping.

Match the AI to the task. Facts need consistency. Strategy benefits from variety.

Test your assumptions. AI will surprise you.

And yeah, using AI to validate AI? It actually works.

---

## The Takeaway

I started out wanting to write a simple automation script.

Ended up learning about CAPTCHA, bot detection, AI consistency patterns, and the weird meta-concept of using one AI to test another.

The big finding: ChatGPT's consistency depends entirely on what you ask.

**Facts?** Rock solid.  
**Code?** Correct but creative.  
**Strategy?** All over the place (in a good way).

And using Claude to test ChatGPT? Worked way better than my original plan.

Sometimes the detour is better than the route you planned.

---

**Ever noticed ChatGPT giving you different answers? What's your experience been?**

Let me know in the comments.

---

**Tags:** Artificial Intelligence, ChatGPT, Claude AI, Browser Automation, Selenium, Software Testing, AI Validation, Test Automation
