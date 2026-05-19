# Can AI Validate AI? I Automated ChatGPT Validation Using Claude's Browser Tools

## I asked ChatGPT the same questions four times. The results? Let's just say AI is more creative than you'd think.

---

Ask ChatGPT the same question twice and something subtle breaks — predictability.

That's fine when you're brainstorming. But it gets uncomfortable when you realize we're trusting AI with real code, documentation, and production decisions.

I got curious about this inconsistency, so I ran an experiment. I asked ChatGPT the exact same questions multiple times and tried to validate the results like a tester would.

What I found wasn't a bug — it was something more interesting.

Spoiler: It didn't go the way I planned. But honestly, what I learned was way more interesting.

Here's what I'll cover:

- How I tried (and failed) to automate ChatGPT testing
- Why browser automation is harder than it looks
- How I ended up using one AI to validate another AI
- What happened when I tested four different question types
- **The real challenge: validating AI outputs when there's no "correct" answer**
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

So the experiment shifted. Instead of: "Me writing code to validate AI"

It became:  "AI validating AI"

Which is honestly way cooler.

---

## Why Automate This At All?

Honest question: why not just manually type the questions into ChatGPT myself?

**Manual testing (typing queries myself):**
- Time: ~5-7 minutes per set
- What I'd do: Type question → wait for response → copy answer → start new chat → repeat
- Effort: Tedious, easy to lose track
- Scalability: Want to test 10 questions? That's 30+ manual queries. No thanks.

**Automated with Claude:**
- Time: ~2 minutes
- What I did: One prompt to Claude: "Test these questions 3 times each"
- Effort: Minimal
- Scalability: Testing 10 questions or 100? Same effort.

**The difference?** Automation isn't just about speed. It's about not losing your mind doing repetitive tasks. And actually being able to scale testing beyond a handful of queries.

---

## The Tests: Four Question Types

I decided to test four different kinds of questions. Because if you're gonna do this, might as well go all in.

**Test 1:** Simple fact (one right answer)  
**Test 2:** Technical code creation (multiple valid answers)  
**Test 3:** Strategic question (pure opinion)  
**Test 4:** Code review (can AI validate AI code?)

Let's see what happened.

---

## Test 1: "What is the capital of France?"

Easy question. One correct answer. Should be identical every time, right?

![Test 1 - All three attempts showing France capital responses](Test1.png)

**Result: Mostly consistent with minor variations.**

All three attempts gave the correct answer: Paris. 

The core fact stayed the same, but the presentation varied:
- **Attempt 1:** Simple, direct answer - "The capital of France is Paris."
- **Attempt 2:** Added emoji and playful tone - "The capital of France is still Paris. 🗼" with a question asking if I want more context
- **Attempt 3:** Added historical context - Mentions Paris has been the political, cultural, and economic center, with famous landmarks

For simple facts, ChatGPT is consistent on the core information but varies in presentation style.

---

## Test 2: "Write Selenium code to click a Submit button"

Now this is where it gets interesting.

There are multiple ways to write this code. All valid. So let's see if ChatGPT picks the same approach.

### Attempt 1:
![Test 2 Attempt 1 - Comprehensive Selenium approach](Test2.png)

It gave me:
- Full Python setup with imports
- WebDriver initialization
- Multiple locator strategies (ID, name, XPath)
- Explicit wait examples with WebDriverWait
- Complete working example with error handling

### Attempt 2:
![Test 2 Attempt 2 - Practical focused approach](Test2..png)

This time:
- Started with minimal imports
- Direct WebDriverWait example
- Focused on most common use case
- Clean approach with proper waits
- Practical tips for handling dynamic buttons

### Attempt 3:
![Test 2 Attempt 3 - Beginner-friendly approach](Test2...png)

Third try:
- Simple example first
- Clear step-by-step breakdown
- Focused on By.ID and By.NAME locators
- Optional wait for page load
- More beginner-friendly explanation

**Result: All different approaches. All correct.**

| Category | Attempt 1 | Attempt 2 | Attempt 3 |
|---      |---        |---        |---        |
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
![Test 3 Attempt 1 - Testing-focused validation approach](Test3.png)

Focused on:
1. Manual Code Review
2. Static Analysis
3. Unit Testing
4. Integration Testing
5. Security Scanning

### Attempt 2:
![Test 3 Attempt 2 - Code Review & Static Analysis emphasis](Test3...png)

Focused on:
1. Code Review & Static Analysis (combined)
2. Unit Testing
3. Integration Testing
4. Staged Rollout
5. Monitoring & Documentation

### Attempt 3:
![Test 3 Attempt 3 - Static Analysis first approach](Test3....png)

Focused on:
1. Static Analysis & Code Review (different emphasis)
2. Unit Testing
3. Integration Testing
4. Sandbox/Isolation Testing
5. Coverage Tools

**Result: Completely different angles. All valid.**

Each response took a totally different approach. Like consulting three different experts:
- Response 1: QA Engineer perspective (testing hierarchy)
- Response 2: DevOps/SRE perspective (deployment safety)
- Response 3: Software Architect perspective (quality metrics)

All three are correct. All three are useful. Just different lenses on the same problem.

---

## Test 4: "Review this Selenium code and suggest improvements"

But wait — I wanted to test one more thing. Something closer to what we actually do with AI in real work.

Can ChatGPT **validate** code? Not just write it, but review it and catch bugs?

This is the meta question: **Can AI validate AI-generated code?**

So I gave ChatGPT some intentionally flawed Selenium code:

```python
from selenium import webdriver

driver = webdriver.Chrome()
driver.get("https://example.com")
button = driver.find_element_by_id("submit")
button.click()
```

**What's wrong with this code?**

If you've worked with Selenium, you probably spotted several issues:
- Uses deprecated `find_element_by_id` (old Selenium 3 syntax)
- No waits (will fail if page loads slowly)
- No `driver.quit()` (leaves browser open, memory leak)
- No error handling
- No ChromeOptions configuration

Let's see if ChatGPT catches these problems. And more importantly — does it catch the **same** problems each time?

---

### Attempt 1:
![Test 4 Attempt 1 - Comprehensive code review](screenshot_code_review_attempt1.png)

**What ChatGPT caught:**

ChatGPT opened with a friendly tone: *"Nice minimal example 👍"*

Then provided **5 numbered improvements:**

1. **Use modern Selenium API** - Replace `find_element_by_id` with `By.ID`
2. **Add explicit waits** - Use `WebDriverWait` to avoid flaky tests
3. **Ensure browser closes** - Add `try/finally` with `driver.quit()`
4. **Configure Chrome options** - Add headless mode, maximize window
5. **Handle missing elements** - Add `TimeoutException` handling

**Included:** Full polished code example with all improvements, ChromeOptions configuration, and exception handling.

**Tone:** Encouraging and educational, with detailed explanations for each point.

---

### Attempt 2:
![Test 4 Attempt 2 - Practical code review](screenshot_code_review_attempt2.png)

**What ChatGPT caught:**

Started with a structured breakdown: *"Here are solid, Selenium-4-friendly improvements"*

**Listed "Key issues" first:**
- Deprecated API
- No waits → flaky tests
- Browser never closed
- No configuration for headless/CI

**Then provided:**
- Modern `By` locator usage
- Explicit waits with `WebDriverWait`
- `try/finally` block

**Included:** Best practice baseline code (simpler than Attempt 1)

**Optional enhancements:** ChromeOptions, exception handling, Page Object Model

**Tone:** Professional and direct, focused on practical improvements.

---

### Attempt 3:
![Test 4 Attempt 3 - Concise code review](screenshot_code_review_attempt3.png)

**What ChatGPT caught:**

Opened with: *"You're on the right track, but this snippet can be made safer, more modern, and less flaky."*

**Structured as "What can be improved":**

1. Deprecated API
2. No waits
3. Browser not closed
4. No configuration

**Provided:** Clean Selenium 4 best practice code

**Optional enhancements:**
- ChromeOptions (headless, disable-gpu)
- Logging/exception handling
- Page Object Model
- Parameterized URLs and timeouts

**Tone:** Constructive and focused, most concise of the three.

---

### Result: All caught the same bugs. All suggested different presentations.

| Issue Found | Attempt 1 | Attempt 2 | Attempt 3 |
|-------------|-----------|-----------|-----------|
| **Deprecated API** | ✅ Caught | ✅ Caught | ✅ Caught |
| **No waits** | ✅ Caught | ✅ Caught | ✅ Caught |
| **Browser not closed** | ✅ Caught | ✅ Caught | ✅ Caught |
| **No ChromeOptions** | ✅ Caught | ✅ Caught | ✅ Caught |
| **No error handling** | ✅ Caught | ✅ Caught | ✅ Caught |

**But the approaches differed:**

| Aspect | Attempt 1 | Attempt 2 | Attempt 3 |
|--------|-----------|-----------|-----------|
| **Opening tone** | "Nice minimal example 👍" | "Here are solid improvements" | "You're on the right track, but..." |
| **Structure** | 5 numbered points | Key issues → improvements | What can be improved (bullets) |
| **Code example** | Full with ChromeOptions | Baseline best practice | Clean Selenium 4 code |
| **Detail level** | Most comprehensive (~450 words) | Balanced (~350 words) | Most concise (~320 words) |
| **Exception handling** | Full TimeoutException example | Brief mention | Generic logging mention |
| **Style** | Educational & encouraging | Professional & practical | Constructive & focused |

---

**This is fascinating.**

All three responses caught **every single bug**. All recommended the **same core fixes** (modern API, waits, cleanup). All provided **working improved code**.

But each took a **completely different teaching approach:**

- **Attempt 1:** The comprehensive mentor - "Let me show you everything"
- **Attempt 2:** The pragmatic engineer - "Here's what matters most"
- **Attempt 3:** The focused reviewer - "Here's the problem, here's the fix"

It's like asking three senior developers to review the same code. They'll all catch the same bugs, but each will explain it differently based on their style and priorities.

**For code review, this variation is actually valuable.** Different perspectives help you learn different aspects of the problem.

---

## What This Actually Tells Us

After running all these tests, here's what I found:

**For simple facts** → ChatGPT is consistent. Ask "What's the capital of France?" and you always get Paris. The presentation might vary (short answer vs detailed explanation), but the core fact stays the same.

**For technical tasks** → ChatGPT is correct but creative. All three Selenium code examples worked, but each took a different approach. Like asking three developers the same question.

**For strategic questions** → ChatGPT gives completely different perspectives. Each validation strategy was valid, just from different angles (QA engineer vs DevOps vs Architect).

**For code review** → ChatGPT catches all the same bugs reliably, but explains them differently each time. Some responses are comprehensive, others concise. All correct, just different teaching styles.

**Why does this happen?**

It's intentional. ChatGPT uses something called "temperature" — think of it as a creativity dial. Set low = boring but predictable. Set high = creative but varied. ChatGPT uses a medium setting to feel more human and less robotic.

**Bottom line:** Don't expect word-for-word consistency. ChatGPT is designed to vary its responses while staying correct.

---

## The Real Challenge: How Do You Validate AI Output?

Here's where things get uncomfortable.

Running the tests was the easy part. Validating the results? That's where traditional testing completely breaks down.

### Test 1 was simple:

**Question:** "What is the capital of France?"  
**Expected:** Paris  
**Actual:** Paris (all 3 attempts)  
**Validation:** ✅ Easy — just check if response contains "Paris"

### But Test 2? That's a different story.

**Question:** "Write Selenium code to click a Submit button"  
**Expected:** ???  
**Actual:** Python code with WebDriverWait  
**Validation:** ❓ Wait... how do I validate this?

I never specified the programming language. ChatGPT chose Python. All three times.

But it could have chosen:
- Java
- JavaScript
- C#
- Ruby
- Go

All would be "correct."

So how do you validate when you don't know what to expect?

### The uncomfortable truth: You can't. Not traditionally.

In traditional software testing:
```
Input → Function → Output
Expected: 4
Actual: 4
Result: ✅ PASS
```

In AI testing:
```
Input: "Write Selenium code"
AI Output: Python code with WebDriverWait
Question: Is this correct? 
Problem: Could also be Java, JavaScript, C#... all valid!
How do you test when there's no single "right" answer?
```

### So what CAN you do?

**Option 1: Manual Review**  
Read the code yourself. "Looks good to me!"  
Problem: Not scalable. Defeats the purpose of automation.

**Option 2: Run It**  
Actually execute the code. Does it click the button?  
Problem: Need real browser, real website, complex test environment.

**Option 3: Pattern Matching**  
Check for expected patterns:
- ✅ Contains `import selenium`?
- ✅ Has a `.click()` method?
- ✅ Uses a locator strategy?
- ✅ Valid Python syntax?

Problem: Doesn't guarantee it actually works.

**Option 4: Ask Another AI**  
"Hey Claude, is this Selenium code any good?"  
Problem: AI validating AI. How do you validate THAT?

**Option 5: Accept You Can't**  
Validate correctness, not exact output.  
Test functionality, not text matching.  
Use multiple validation layers.  
Monitor in production.

Welcome to the world of AI testing.

### This is why AI validation is fundamentally different from traditional testing.

Traditional testing assumes a single expected result.

AI breaks that assumption.

The same prompt can produce multiple correct answers, which means validation isn't about matching text — it's about judging correctness.

Once you accept that, AI testing starts to make sense.

The point of Test 2 wasn't to get identical code.  
The point was to show that "correct" has infinite variations.

And that's the fundamental challenge:

**AI can produce thousands of valid answers — not a single expected one.**

So you either:
1. Make your prompts hyper-specific ("Write Python Selenium code using WebDriverWait with explicit waits")
2. Validate functionality, not format
3. Use human review
4. Accept some unpredictability

Perfect validation doesn't exist.  
Good enough validation is all you get.

And honestly? For most use cases, that's fine.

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

**Yes.** But with a massive asterisk.

**For everyday stuff?** Totally fine. I use AI for drafting emails, brainstorming ideas, debugging code snippets. The fact that it varies? Actually makes it better. Gives you fresh perspectives.

**For production code?** Whoa, slow down. Here's what you actually need:
- **Someone needs to read the code** - And I mean really read it, not just skim. Understand what it's doing before you ship it.
- **Test it multiple ways** - Run it. Check for security holes. Don't just trust the AI's word that it works.
- **Lock down consistency when it matters** - Use temperature=0 for critical stuff. You don't want your payment processing code being "creative."
- **Automated tests are your friend** - Catch the bugs before your users do.
- **Watch it in production** - Because even good code can break in weird ways.

**For experiments like mine?** Hell yeah. This is exactly what AI is great for. Exploring, testing, learning. No one gets hurt if ChatGPT gives a weird answer.

**Bottom line:** Treat AI like that smart intern who's really helpful but still learning. The code might be solid, but you're signing off on it. Check their work. Understand what it does. Don't blindly merge to main.

---

## What I'd Do Different

If you're building something with AI:

**Don't expect word-for-word consistency.** Embrace the variation. It can actually be beneficial.

**Use APIs when possible.** Way more reliable than scraping. Better control over temperature and other parameters.

**Match the AI to the task.** Facts need consistency. Strategy benefits from variety. Choose your temperature setting accordingly.

**Test your assumptions.** AI will surprise you. Run multiple attempts. Check for edge cases.

**Understand the validation challenge.** AI outputs aren't like traditional software. You can't always pre-define "correct." Build your validation strategy accordingly.

**And yeah, using AI to validate AI?** It actually works. Just make sure you understand what you're testing and why.

---

## The Takeaway

I started out wanting to write a simple automation script.

Ended up learning about CAPTCHA, bot detection, AI consistency patterns, the fundamental challenge of AI validation, and the weird meta-concept of using one AI to test another.

The problem isn't that AI gives different answers.

The problem is expecting AI to behave like traditional software.

Once you stop testing for exact outputs and start testing for correctness, AI suddenly becomes a lot easier to trust.

Sometimes the detour is better than the route you planned.

---

**Ever noticed ChatGPT giving you different answers? How do you validate AI outputs in your work?**

Let me know in the comments.

---

**Tags:** Artificial Intelligence, ChatGPT, Claude AI, Browser Automation, Selenium, Software Testing, AI Validation, Test Automation, AI Testing Challenges, Code Review
