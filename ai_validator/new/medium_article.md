# Can AI Validate AI? I Used Claude to Test ChatGPT's Consistency

## What happens when you ask the same AI the same question three times? I decided to find out.

---

If you've ever wondered whether AI gives you the same answer twice, you're not alone. I had this nagging question: *Can we actually trust AI to be consistent?* So I did what any curious developer would do — I decided to test it myself.

Spoiler alert: It didn't go as planned. But what I learned was way more interesting than what I originally set out to do.

In this post, I'll walk you through:

- My plan to automate ChatGPT validation
- Why browser automation completely failed
- How I ended up using Claude (another AI) to test ChatGPT
- What the results actually revealed about AI consistency

## The Original Plan: Automate Everything

Here's what I wanted to do:

1. Write a Python script using Playwright
2. Open ChatGPT in a browser automatically
3. Ask the same question 3 times
4. Compare the responses
5. Check if they're identical

Simple, right? I mean, we automate browsers all the time for testing. How hard could it be?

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
textarea.fill("What is the capital of France?")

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

## Then Reality Hit: The CAPTCHA Wall

I ran the script. The browser opened. ChatGPT loaded. And then...

**"Verify you are human"**

A Cloudflare CAPTCHA appeared, blocking everything.

I tried again. Same result.

I waited 30 seconds for manual solving. Still blocked on the next attempt.

Here's what I learned the hard way:

### Why Browser Automation Gets Blocked

ChatGPT (and most modern sites) use sophisticated bot detection:

- **Browser fingerprinting** - They can tell when you're using automation
- **Cloudflare protection** - Detects Playwright, Selenium, Puppeteer
- **Behavioral analysis** - Your bot doesn't move the mouse like a human
- **IP reputation** - Residential IPs from automation get flagged

Basically, my home computer running Playwright was screaming "I'M A BOT!" to ChatGPT's servers.

## The Pivot: What If I Use Another AI?

I was stuck. Then I remembered something — Claude (the AI I was already using for coding help) has browser automation built-in. It's not running from my computer; it's running from Anthropic's infrastructure.

What if Claude could test ChatGPT for me?

This completely changed the experiment. Instead of:

**"Human validates AI using code"**

It became:

**"AI validates AI"**

Which, honestly, is way more interesting.

## How I Made It Work

I asked Claude: *"Can you open ChatGPT and ask it the same question 3 times?"*

Here's what happened:

### Attempt 1: Opening ChatGPT

Claude navigated to ChatGPT using Playwright:

```javascript
await page.goto('https://chatgpt.com');
```

Success! No CAPTCHA. The page loaded clean.

### Attempt 2: Handling Cookies

A cookie consent dialog appeared. Claude clicked "Accept all":

```javascript
await page.getByRole('button', { name: 'Accept all' }).click();
```

### Attempt 3: Finding the Input

Claude found the input box using multiple methods:

```javascript
const input = await page.$('[contenteditable="true"]');
```

### Attempt 4: Asking the Question

Claude typed the question and pressed Enter:

```javascript
await input.type('What is the capital of France?');
await page.keyboard.press('Enter');
```

Question sent! Now we wait for the response.

## The Results: Three Different Answers

I asked ChatGPT the same simple question three times:

**"What is the capital of France?"**

Here's what I got:

| Attempt | Response |
|---------|----------|
| 1 | "Paris 🇫🇷" |
| 2 | "Paris. 🗼" |
| 3 | "The capital of France is Paris." |

### Analysis Time

**✅ Correctness:** All three responses contain "Paris" — technically correct.

**❌ Consistency:** Not identical. Different wording, different emojis, different structures.

This was actually surprising. For a basic factual question, I expected word-for-word identical answers. But that's not how AI works.

## Why AI Responses Vary (The Technical Bit)

AI models like ChatGPT use something called "temperature" — a randomness parameter that makes responses feel more natural and human-like.

Think of it this way:

- **Temperature = 0:** Robot. Same answer every time. Boring but predictable.
- **Temperature = 0.7:** Human-like. Varied responses. More engaging.

ChatGPT deliberately adds variation so it doesn't sound robotic. This is a feature, not a bug.

But it means if you're building something that needs exact consistency, you need to:

- Use API calls with temperature=0
- Validate the *meaning*, not exact words
- Accept that variation is part of AI

## What I Learned From This Experiment

### 1. Browser Automation Has Real Limits

You can't just automate any website anymore. Modern security (CAPTCHA, bot detection, fingerprinting) makes it nearly impossible from standard residential setups.

**Lesson:** If you need reliable automation, use official APIs, not browser scraping.

### 2. AI Infrastructure Matters

Claude succeeded where my local script failed because:

- Different IP addresses (Anthropic's servers, not mine)
- Professional infrastructure
- Less suspicious browser fingerprints

**Lesson:** Where your automation runs matters as much as how you write it.

### 3. AI Isn't Deterministic (By Design)

ChatGPT giving different answers isn't a failure — it's intentional design. AI is built to be conversational and natural, not robotic and repetitive.

**Lesson:** Don't expect AI to be a calculator. It's closer to talking to a smart human.

### 4. Using AI to Validate AI Actually Works

This started as "I'll write code to test AI" and became "I'll use AI to test AI." And honestly? The second approach was faster, easier, and more successful.

**Lesson:** Sometimes the best tool for the job is another AI.

## The Bigger Picture: Can We Trust AI?

So, can AI validate AI? Yes. But should we?

Here's my take:

**For casual use:** AI responses are reliable enough. Small variations don't matter.

**For critical applications:** You need:
- Human verification
- Multiple AI sources
- Deterministic settings (temperature=0)
- Official APIs with logging

**For fun experiments:** Absolutely. It's fascinating to see how AIs behave.

## What This Means for You

If you're building something with AI:

✅ **Don't expect perfect consistency** — embrace variation  
✅ **Use APIs when possible** — more reliable than scraping  
✅ **Test your assumptions** — AI might surprise you  
✅ **Consider AI tools to test AI** — it's actually practical  

## Final Thoughts

I set out to write a simple automation script. I ended up learning about bot detection, AI consistency, and the meta-concept of using AI to validate AI.

The experiment showed that ChatGPT doesn't give identical answers — even for simple questions. But that's okay. It's designed that way. The variation makes it feel more human, more natural, more useful.

And honestly? Using Claude to test ChatGPT worked better than my original plan ever would have.

Sometimes the detour teaches you more than the destination.

---

**Have you noticed AI giving different responses? What's your experience with AI consistency?**

Drop a comment — I'd love to hear your thoughts.

---

**Tags:** Artificial Intelligence, ChatGPT, Claude AI, Browser Automation, Tech Tutorial
