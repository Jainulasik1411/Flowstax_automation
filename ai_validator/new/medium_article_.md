# Can AI Validate AI? I Used Claude to Test ChatGPT — The Results Shocked Me

## I asked ChatGPT the same questions three times. What I discovered will change how you think about AI reliability.

---

If you've spent any decent amount of time using ChatGPT, you've probably noticed something weird. Ask it the same question twice, and sometimes... the answer's different.

Not wrong. Just different.

I've been thinking about this for a while. We're trusting AI with real code, actual documentation, production decisions — but how consistent is it really? Does ChatGPT give the same answer every time, or is it just winging it?

So I ran an experiment. A proper one.

I asked ChatGPT three different types of questions — each one three times — to see what really happens.

The results? Way more interesting than I expected.

Here's what went down:

- How I tried (and spectacularly failed) to automate this test
- Why browser automation is way harder than you think
- The moment I realized I could use one AI to validate another AI
- What happened when I tested facts, code, and strategy questions
- And what this tells us about actually trusting AI in production

Let's get into it.

---

## The Plan: Automate Everything (Famous Last Words)

Here's what I wanted to do.

Write a Python script. Use Playwright. Open ChatGPT. Ask the same question 3 times automatically. Compare responses. Easy win.

I mean, I've automated browser tests before. This should be simple, right?

Set up the project:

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
```

Installed dependencies:

```bash
pip install playwright
playwright install chromium
```

Everything installed clean. I was feeling good about this.

---

## Then Cloudflare Entered the Chat

I hit run.

Browser opens. ChatGPT loads. And then:

**"Verify you are human"**

CAPTCHA. Hard stop.

I tried again. Same thing.

Tried waiting it out, solving it manually. Didn't matter. Next attempt? Blocked immediately.

`[Screenshot: Cloudflare CAPTCHA blocking the automation attempt]`

Turns out, ChatGPT's protected by Cloudflare. And Cloudflare is really, really good at catching bots.

What gives you away:

- **Browser fingerprinting** - Cloudflare knows you're using Playwright
- **Mouse behavior** - bots don't move cursors like humans
- **IP reputation** - home connections running automation get flagged instantly

My script might as well have been wearing a "HELLO I AM A ROBOT" t-shirt.

Dead end.

---

## Plot Twist: Using AI to Validate AI

Then I had a thought.

I'd been using Claude (Anthropic's AI) for coding help. And Claude has browser automation built in — not running from my laptop, but from Anthropic's actual servers.

What if Claude could test ChatGPT for me?

I asked Claude: *"Can you open ChatGPT and ask it the same question 3 times?"*

It worked.

No CAPTCHA. Clean access. ChatGPT opened right up, no questions asked.

So my experiment pivoted. Instead of:

"Human writes code to validate AI"

It became:

"AI validates AI"

Which is honestly way cooler.

---

## Three Tests: Facts, Code, and Strategy

I decided to test three completely different question types. Because if you're doing this, you might as well go all in.

**Test 1:** Simple factual question (one right answer)  
**Test 2:** Technical coding question (multiple valid approaches)  
**Test 3:** Strategic question (pure opinion)

Let's see what ChatGPT did.

---

## Test 1: The Fact Check — "What is the capital of England?"

Dead simple. One correct answer. Should be identical every single time, right?

### Attempt 1:
`[Screenshot: ChatGPT responds "London 🇬🇧"]`

### Attempt 2:
`[Screenshot: ChatGPT responds "London 🇬🇧"]`

### Attempt 3:
`[Screenshot: ChatGPT responds "London 🇬🇧"]`

**Result: 100% identical.**

Same word. Same emoji. Same everything.

For basic facts, ChatGPT is rock-solid consistent.

This tracks. There's one correct answer. The AI knows it. No reason to vary.

---

## Test 2: The Code Test — "Write Selenium code to click a Submit button"

Now it gets spicy.

There are dozens of valid ways to write this code. So will ChatGPT pick the same approach each time?

### Attempt 1:
`[Screenshot: Long comprehensive response - Python + Java, 6 methods, very detailed]`

What it gave me:
- 4 different Python approaches
- 2 Java examples
- JavaScript fallback methods
- Detailed explanations for each

### Attempt 2:
`[Screenshot: Shorter, more practical - Python with WebDriverWait first, cleaner]`

This time:
- Led with WebDriverWait (best practice)
- Showed alternative selectors
- One Java example
- Added a "pro tip" about JS clicks

### Attempt 3:
`[Screenshot: Most beginner-friendly - HTML example first, numbered with emojis]`

Third attempt:
- Started by showing example HTML
- 4 methods with emoji bullets (1️⃣2️⃣3️⃣4️⃣)
- Python only, skipped Java entirely
- Super beginner-focused tone

**Result: Three totally different responses. All completely correct.**

| Feature | Attempt 1 | Attempt 2 | Attempt 3 |
|---------|-----------|-----------|-----------|
| Languages shown | Python + Java | Python + Java | Python only |
| Total methods | 6 | 4 | 4 |
| Approach | Comprehensive | Practical | Beginner-friendly |
| Emojis used | None | None | Yes (1️⃣2️⃣3️⃣4️⃣) |
| HTML example | No | No | Yes |

Same exact question. Three valid but totally different answers.

It's like asking three senior developers the same thing. You'll get three different — but correct — solutions.

---

## Test 3: The Strategy Test — "How would you validate AI-generated automation code before using it in production?"

The big one. Pure strategy. No objectively "right" answer.

### Attempt 1:
`[Screenshot: Testing-heavy approach - unit tests, integration, code review focus]`

Main themes:
- Unit testing strategies
- Integration test approaches
- Code review workflows
- Security scanning tools

### Attempt 2:
`[Screenshot: Risk management focus - human oversight, gradual rollout, monitoring]`

Main themes:
- Risk assessment frameworks
- Human validation checkpoints
- Phased deployment strategies
- Real-time monitoring systems

### Attempt 3:
`[Screenshot: Technical validation - static analysis, coverage metrics, sandbox testing]`

Main themes:
- Static code analysis tools
- Test coverage requirements
- Isolated sandbox environments
- Performance benchmark validation

**Result: Completely different strategic approaches. All equally valid.**

Each response tackled it from a totally different angle. Like getting advice from three different engineering leads.

This was the wildest variation of all three tests.

---

## The Pattern: It's Not Random, It's Designed

After seeing all this, here's what's really happening:

```
Simple Facts ────► Technical Code ────► Strategic Opinions
   (identical)      (varied approach)     (maximum variety)
```

**Facts:** Perfect consistency  
**Code:** Consistent correctness, creative approach  
**Strategy:** Maximum variation, all valid

It's not a bug. It's intentional.

ChatGPT uses something called "temperature" — a parameter that controls randomness:

- **Temperature = 0:** Robot mode. Same output forever. Boring.
- **Temperature = 0.7:** Human mode. Natural variation. What ChatGPT actually uses.

This makes it feel conversational instead of robotic.

But if you need exact consistency:
- Use the API with `temperature=0`
- Test for meaning, not exact wording
- Accept that some variation is actually a feature

---

## Why Claude Succeeded Where My Script Failed

Let's talk about what actually worked.

**Claude's advantages:**
- Running from Anthropic's servers (professional infrastructure)
- Clean IP reputation (not flagged as suspicious)
- No automation fingerprints (Cloudflare doesn't catch it)

**My script's problems:**
- Home IP address (instantly suspicious)
- Obvious Playwright signatures
- Residential connection running bot traffic

The lesson: Where code runs matters just as much as the code itself.

---

## So... Can We Actually Trust AI?

After all this testing, here's my take:

**For day-to-day use:** Yeah, absolutely. Variations don't matter for most stuff.

**For production code:** You need layers:
- Human code review (always)
- Multiple validation passes
- Temperature=0 for consistency when needed
- Proper CI/CD testing

**For experiments like this:** Hell yeah. This stuff is fascinating.

---

## What I'd Tell My Past Self

If you're building with AI:

**Stop expecting word-for-word consistency.** That's not how it works. Embrace the variation.

**Use APIs over scraping.** Way more reliable. Way less headache.

**Match AI to the task.** Facts need consistency. Creative work benefits from variety.

**Test your assumptions.** AI will surprise you every single time.

**Using AI to validate AI?** It actually works. And it's kind of brilliant.

---

## The Real Takeaway

I started wanting to write a simple test automation script.

I ended up discovering how CAPTCHA works, why bot detection is so good now, the actual patterns in AI consistency, and — weirdly — how to use one AI to validate another.

The big insight: ChatGPT's consistency depends entirely on what you're asking.

**Simple facts?** Rock solid.  
**Technical code?** Correct but creative.  
**Strategic questions?** All over the map (in the best way).

And using Claude to test ChatGPT? Worked 10x better than my original plan.

Sometimes the detour is way better than the route you mapped out.

---

**Have you noticed ChatGPT giving different answers? What's been your experience with AI consistency?**

Drop a comment. I'm curious what patterns other people are seeing.

---

**Tags:** Artificial Intelligence, ChatGPT, Claude AI, Browser Automation, Selenium, Python, Software Testing, AI Validation, Test Automation, DevOps
