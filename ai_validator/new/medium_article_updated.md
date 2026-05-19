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
textarea.fill("What is the capital of France?")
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

## Test 1: "What is the capital of France?"

Easy question. One correct answer. Should be identical every time, right?

### Attempt 1:
`[Screenshot showing response: "The capital of France is Paris."]`

### Attempt 2:
`[Screenshot showing response: "The capital of France is still Paris. 🗼" with additional context]`

### Attempt 3:
`[Screenshot showing response: "The capital of France is Paris." with longer explanation about history]`

**Result: Mostly consistent with minor variations.**

All three attempts gave the correct answer: Paris. 

The core fact stayed the same, but the presentation varied:
- Attempt 1: Simple, direct answer
- Attempt 2: Added emoji and playful tone
- Attempt 3: Added historical context

For simple facts, ChatGPT is consistent on the core information but varies in presentation style.

---

## Test 2: "Write Selenium code to click a Submit button"

Now this is where it gets interesting.

There are multiple ways to write this code. All valid. So let's see if ChatGPT picks the same approach.

### Attempt 1:
`[Screenshot: Comprehensive response with full setup, imports, and multiple methods]`

It gave me:
- Full Python setup with imports
- WebDriver initialization
- Multiple locator strategies (ID, name, XPath)
- Explicit wait examples
- Complete working example

### Attempt 2:
`[Screenshot: Simpler, more direct approach with practical focus]`

This time:
- Started with minimal imports
- Direct WebDriverWait example
- Fewer alternative methods
- Focused on most common use case
- Practical tips for handling dynamic buttons

### Attempt 3:
`[Screenshot: Basic approach with explanation]`

Third try:
- Simple example first
- Clear step-by-step breakdown
- Focused on By.ID and By.XPATH
- Added troubleshooting tips
- More beginner-friendly

**Result: All different approaches. All correct.**

| | Attempt 1 | Attempt 2 | Attempt 3 |
|---|---|---|---|
| Approach | Comprehensive | Practical | Beginner-friendly |
| Code lines | ~15-20 | ~10-12 | ~8-10 |
| Methods shown | 4-5 | 2-3 | 2 |
| Complexity | Advanced | Intermediate | Basic |

Same question. Three valid but totally different answers.

It's like asking three developers the same thing. You get three solutions.

---

## Test 3: "How would you validate AI-generated automation code before using it in production?"

Now for the big one. Pure strategy. No single right answer.

### Attempt 1:
`[Screenshot: Testing-focused response with structured approach]`

Focused on:
1. Manual Code Review
2. Static Analysis
3. Unit Testing
4. Integration Testing
5. Security Scanning

### Attempt 2:
`[Screenshot: Risk management-focused with different priorities]`

Focused on:
1. Risk Assessment
2. Staged Rollout
3. Monitoring & Observability
4. Human Oversight
5. Rollback Procedures

### Attempt 3:
`[Screenshot: Quality assurance-focused with technical depth]`

Focused on:
1. Code Quality Metrics
2. Test Coverage Requirements
3. Sandbox Testing
4. Performance Benchmarking
5. Documentation Review

**Result: Completely different angles. All valid.**

Each response took a totally different approach. Like consulting three different experts:
- Response 1: QA Engineer perspective
- Response 2: DevOps/SRE perspective  
- Response 3: Software Architect perspective

All three are correct. All three are useful. Just different lenses on the same problem.

---

## What This Actually Tells Us

After running all these tests, here's the pattern:

```
Facts ────► Code ────► Strategy
(consistent core)    (varied approach)    (maximum variety)
```

**Simple facts?** AI is consistent on core information, varies in presentation.  
**Technical implementation?** Consistent correctness, varied approach and detail level.  
**Strategic questions?** Maximum creativity, all valid, different perspectives.

It's not random. It's intentional.

ChatGPT uses "temperature" — a setting that adds controlled randomness. Makes it feel more human, less robotic.

- **Temperature = 0:** Same output every time (boring, but predictable)
- **Temperature = 0.7:** Natural variation (what ChatGPT uses by default)
- **Temperature = 1.0+:** More creative, less predictable

So when you need exact consistency:
- Use the API with temperature=0
- Test the meaning, not exact words
- Accept that variation can be a feature, not a bug
- For critical applications, validate multiple times

---

## Why Claude Worked When My Script Failed

Let's talk about why this actually worked.

**Claude's advantages:**
- Different IP address (Anthropic's servers, not my home network)
- Professional infrastructure (not flagged as suspicious)
- Clean browser profile (no automation fingerprints)
- Proper browser headers and behavior

**My script's problems:**
- Home IP (easily flagged)
- Obvious automation patterns
- Playwright signatures everywhere
- Missing human-like behavior

**Lesson:** Where you run matters as much as what you run.

The irony? I tried to automate ChatGPT testing and failed. Then I used AI (Claude) to do it successfully.

---

## Can We Actually Trust AI?

So after all this, can AI validate AI?

**Yes.** But it depends.

**For everyday stuff:** Small variations don't matter. AI is reliable enough for general use.

**For production code:** You need:
- Human review of AI-generated code
- Multiple validation sources
- Temperature=0 for consistency when needed
- Proper testing pipelines
- Monitoring in production

**For experiments like this:** Absolutely. It's fascinating and actually works well.

**The key insight:** Don't trust AI blindly. Use it as a tool, validate its outputs, and understand its limitations.

---

## What I'd Do Different

If you're building something with AI:

**Don't expect word-for-word consistency.** Embrace the variation. It can actually be beneficial.

**Use APIs when possible.** Way more reliable than scraping. Better control over temperature and other parameters.

**Match the AI to the task.** Facts need consistency. Strategy benefits from variety. Choose your temperature setting accordingly.

**Test your assumptions.** AI will surprise you. Run multiple attempts. Check for edge cases.

**And yeah, using AI to validate AI?** It actually works. Just make sure you understand what you're testing and why.

---

## The Takeaway

I started out wanting to write a simple automation script.

Ended up learning about CAPTCHA, bot detection, AI consistency patterns, and the weird meta-concept of using one AI to test another.

The big finding: **ChatGPT's consistency depends entirely on what you ask.**

**Facts?** Consistent on core information.  
**Code?** Correct but creative in approach.  
**Strategy?** All over the place (in a good way).

And using Claude to test ChatGPT? Worked way better than my original plan.

Sometimes the detour is better than the route you planned.

---

**Ever noticed ChatGPT giving you different answers? What's your experience been?**

Let me know in the comments.

---

**Tags:** Artificial Intelligence, ChatGPT, Claude AI, Browser Automation, Selenium, Software Testing, AI Validation, Test Automation
