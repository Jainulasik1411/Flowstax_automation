# Can AI Validate AI? I Used Claude to Test ChatGPT's Consistency

## What happens when you ask the same AI the same question three times? I ran the experiment to find out.

---

If you've spent any decent amount of time using AI tools, you've probably wondered: *Does ChatGPT give the same answer twice?* I mean, we're trusting these tools with code, documentation, decisions — but how consistent are they really?

So I did what any curious developer would do. I decided to test it.

Spoiler alert: It didn't go as planned. But what I learned was way more interesting than what I originally set out to do.

In this post, I'll walk you through:

- My plan to automate ChatGPT validation
- Why browser automation completely failed
- How I ended up using Claude (another AI) to test ChatGPT
- What happened when I asked three different types of questions
- What this reveals about AI reliability

---

## The Original Plan: Automate Everything

Here's what I wanted to do:

1. Write a Python script using Playwright
2. Open ChatGPT in a browser automatically
3. Ask the same question multiple times
4. Compare the responses
5. Check for consistency

Simple enough, right? I mean, we automate browsers all the time for testing. How hard could it be?

I set up my project folder, installed the dependencies, and wrote the automation script. Everything looked good on paper.

## The Setup (That Seemed Promising)

I created a simple folder structure:

```
ai_validator/
├── chatgpt_automation.py
├── requirements.txt
├── setup.bat
└── run.bat
```

The Python script was straightforward:

```python
from playwright.sync_api import sync_playwright

# Navigate to ChatGPT
page.goto("https://chatgpt.com/")

# Find input box
textarea = page.query_selector('textarea')

# Type question
textarea.fill("What is the capital of England?")

# Press Enter
textarea.press("Enter")

# Wait for response
time.sleep(10)

# Extract response
response = page.query_selector('[data-message-author-role="assistant"]')
```

I ran `setup.bat` to install everything:

```bash
pip install playwright
playwright install chromium
```

Everything installed perfectly. I was feeling pretty good about this.

---

## Then Reality Hit: The CAPTCHA Wall

I ran the script. The browser opened. ChatGPT loaded. And then...

**"Verify you are human"**

A Cloudflare CAPTCHA appeared, blocking everything.

I tried again. Same result.

I waited 30 seconds for manual solving. Still blocked on the next attempt.

`[Screenshot: Cloudflare CAPTCHA blocking automation - the "Verify you are human" checkbox]`

Here's what I learned the hard way:

### Why Browser Automation Gets Blocked

ChatGPT (and most modern sites) use sophisticated bot detection:

- **Browser fingerprinting** - They can tell when you're using automation
- **Cloudflare protection** - Detects Playwright, Selenium, Puppeteer
- **Behavioral analysis** - Your bot doesn't move the mouse like a human
- **IP reputation** - Residential IPs from automation get flagged

Basically, my home computer running Playwright was screaming "I'M A BOT!" to ChatGPT's servers.

I was stuck.

---

## The Pivot: What If I Use Another AI?

Then I remembered something — Claude (the AI I was already using for coding help) has browser automation built-in. It's not running from my computer; it's running from Anthropic's infrastructure.

What if Claude could test ChatGPT for me?

This completely changed the experiment. Instead of:

**"Human validates AI using code"**

It became:

**"AI validates AI"**

Which, honestly, is way more interesting.

---

## How I Made It Work

I asked Claude: *"Can you open ChatGPT and ask it the same question 3 times?"*

Here's what happened:

### Attempt 1: Opening ChatGPT

Claude navigated to ChatGPT using Playwright:

```javascript
await page.goto('https://chatgpt.com');
```

Success! No CAPTCHA. The page loaded clean.

### Attempt 2: Finding the Input

Claude found the input box:

```javascript
const input = await page.$('[contenteditable="true"]');
```

### Attempt 3: Asking Questions

Claude typed the questions and pressed Enter:

```javascript
await input.type('What is the capital of England?');
await page.keyboard.press('Enter');
```

Question sent! Now we wait for responses.

---

## The Experiments: Three Different Question Types

I decided to test three types of questions to see how AI consistency varies:

### Test 1: Simple Factual Question
### Test 2: Technical Coding Question  
### Test 3: Strategic/Opinion Question

Let's see what happened.

---

## Test 1: Simple Facts — "What is the capital of England?"

This is the easiest test. A basic fact with one correct answer.

### Attempt 1:
`[Screenshot: ChatGPT response - "London 🇬🇧"]`

### Attempt 2:
`[Screenshot: ChatGPT response - "London 🇬🇧"]`

### Attempt 3:
`[Screenshot: ChatGPT response - "London 🇬🇧"]`

### Analysis:

**✅ Perfect Consistency**

All three responses were **identical**: "London 🇬🇧"

**Key Finding:** For simple factual questions, ChatGPT is 100% consistent. Same answer, same emoji, same format.

This makes sense — there's one correct answer, and the AI knows it.

---

## Test 2: Technical Code — "Write Selenium code to click a Submit button"

Now let's test something more complex. Code has multiple valid approaches, so this should be more interesting.

### Attempt 1:
`[Screenshot: ChatGPT response showing comprehensive Python + Java examples with multiple methods]`

**Response included:**
- Python examples (4 different methods)
- Java examples (2 methods)
- JavaScript fallback options
- Detailed explanations for each approach

### Attempt 2:
`[Screenshot: ChatGPT response showing simpler Python-first approach with WebDriverWait example]`

**Response included:**
- Python WebDriverWait example first
- Alternative locators (by ID, name, text)
- Java example
- Pro tip about JS clicks

### Attempt 3:
`[Screenshot: ChatGPT response showing HTML example first, then numbered Python methods with emojis]`

**Response included:**
- Example HTML button first
- 4 numbered Python methods (with emoji bullets 1️⃣2️⃣3️⃣4️⃣)
- Recommended WebDriverWait approach
- NO Java examples

### Analysis:

**❌ NOT Consistent — But All Correct**

All three responses:
- ✅ Provided valid Selenium code
- ✅ Clicked Submit button correctly
- ✅ Used Python as primary language
- ❌ Different structure and organization
- ❌ Different methods shown
- ❌ Different order of presentation

**Key Differences:**

| Feature | Attempt 1 | Attempt 2 | Attempt 3 |
|---------|-----------|-----------|-----------|
| **Languages** | Python + Java | Python + Java | Python only |
| **Methods shown** | 6 total | 4 total | 4 total |
| **Style** | Comprehensive | Practical | Beginner-friendly |
| **Emojis** | None | None | Numbered (1️⃣2️⃣3️⃣4️⃣) |
| **HTML example** | No | No | Yes |

**Key Finding:** For technical questions, ChatGPT varies its approach while staying correct. It's like asking three developers the same question — you get three valid but different solutions.

---

## Test 3: Strategic Question — "How would you validate AI-generated automation code before using it in production?"

This tests opinion and strategy — areas where there's no single "right" answer.

### Attempt 1:
`[Screenshot: ChatGPT response focusing on testing strategies and quality gates]`

**Main points:**
- Unit testing approaches
- Integration testing
- Code review processes
- Security scanning

### Attempt 2:
`[Screenshot: ChatGPT response focusing on risk assessment and human oversight]`

**Main points:**
- Risk categorization
- Human validation workflows
- Gradual rollout strategies
- Monitoring and alerts

### Attempt 3:
`[Screenshot: ChatGPT response focusing on technical validation methods]`

**Main points:**
- Static code analysis
- Test coverage requirements
- Sandbox testing
- Performance benchmarks

### Analysis:

**❌ Highly Variable — All Valid Approaches**

Each response took a completely different angle:
- **Attempt 1:** Testing-focused
- **Attempt 2:** Risk management-focused  
- **Attempt 3:** Technical validation-focused

**Key Finding:** For strategic/opinion questions, ChatGPT shows maximum variation. Each response is like consulting a different expert — all valid, but approaching the problem differently.

---

## What This All Means: Understanding AI Consistency

After running these tests, here's what I learned:

### The Consistency Spectrum

```
Simple Facts ──────► Technical Code ──────► Strategy/Opinion
   (100% same)      (structure varies)     (approaches vary)
```

AI consistency depends on the question type:

1. **Facts:** Perfectly consistent  
2. **Code:** Consistent in correctness, varied in approach  
3. **Opinions:** Maximum variation, all valid  

### Why AI Responses Vary

AI models like ChatGPT use something called "temperature" — a randomness parameter that makes responses feel more natural and human-like.

Think of it this way:

- **Temperature = 0:** Robot. Same answer every time. Boring but predictable.
- **Temperature = 0.7:** Human-like. Varied responses. More engaging.

ChatGPT deliberately adds variation so it doesn't sound robotic. This is a feature, not a bug.

But it means if you're building something that needs exact consistency, you need to:

- Use API calls with temperature=0
- Validate the *meaning*, not exact words
- Accept that variation is part of AI

---

## Why Claude Succeeded Where My Script Failed

Let's talk about why this worked:

### 1. Infrastructure Matters

Claude succeeded where my local script failed because:

- **Different IP addresses** - Anthropic's servers, not my home IP
- **Professional infrastructure** - Less suspicious to security systems
- **Clean browser fingerprints** - Not flagged as automation

**Lesson:** Where your automation runs matters as much as how you write it.

### 2. Using AI to Test AI Actually Works

This started as "I'll write code to test AI" and became "I'll use AI to test AI." And honestly? The second approach was faster, easier, and more successful.

**Lesson:** Sometimes the best tool for the job is another AI.

### 3. Browser Automation Has Real Limits

You can't just automate any website anymore. Modern security (CAPTCHA, bot detection, fingerprinting) makes it nearly impossible from standard residential setups.

**Lesson:** If you need reliable automation, use official APIs, not browser scraping.

---

## The Bigger Picture: Can We Trust AI?

So, can AI validate AI? Yes. But should we?

Here's my take:

**For casual use:** AI responses are reliable enough. Small variations don't matter for most tasks.

**For critical applications:** You need:
- Human verification
- Multiple AI sources
- Deterministic settings (temperature=0)
- Official APIs with logging
- Validation workflows

**For experiments like this:** Absolutely. It's fascinating to see how AIs behave and what patterns emerge.

---

## What This Means for You

If you're building something with AI:

✅ **Don't expect perfect consistency** — embrace variation for creativity  
✅ **Use APIs when possible** — more reliable than scraping  
✅ **Match AI to task type** — facts need consistency, strategy benefits from variety  
✅ **Test your assumptions** — AI might surprise you  
✅ **Consider AI tools to validate AI** — it's practical and effective  

---

## Practical Takeaways

### When AI Is Consistent:
- Simple factual questions
- Well-defined problems with one answer
- Mathematical calculations
- Data lookups

### When AI Varies:
- Code implementation (multiple valid approaches)
- Creative writing
- Strategic recommendations
- Opinion-based questions

### When to Worry:
- Mission-critical code without human review
- Safety-critical systems
- Financial transactions
- Medical advice

---

## Final Thoughts

I set out to write a simple automation script. I ended up learning about bot detection, AI consistency patterns, and the meta-concept of using AI to validate AI.

The experiment showed that ChatGPT's consistency depends entirely on what you're asking:

- **Facts?** Perfectly consistent.
- **Code?** Consistent correctness, varied approach.
- **Strategy?** Maximum creativity.

And honestly? Using Claude to test ChatGPT worked better than my original plan ever would have. The variation it revealed isn't a flaw — it's what makes AI feel natural and useful.

Sometimes the detour teaches you more than the destination.

---

**Have you noticed AI giving different responses? What's your experience with AI consistency?**

Drop a comment — I'd love to hear your thoughts.

---

## Resources

All code and screenshots from this experiment are available in my GitHub repository (link in comments).

If you want to try this yourself:
- The automation scripts are in `C:\TestClaudeFile\ai_validator\`
- Screenshots are saved with each attempt
- Full analysis in `chatgpt_test_results.md`

---

**Tags:** Artificial Intelligence, ChatGPT, Claude AI, Browser Automation, Selenium, Software Testing, AI Reliability, Test Automation
