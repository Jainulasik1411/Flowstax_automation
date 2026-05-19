# AI Output Validator - Browser Automation

Automatically verify AI outputs by asking questions multiple times and checking for consistency and correctness.

## Features

✅ Automate ChatGPT browser interaction  
✅ Ask the same question multiple times  
✅ Check if AI gives consistent answers  
✅ Verify correctness against expected answers  
✅ Generate detailed validation reports  
✅ Save results to JSON files  

---

## Installation & Setup

### Step 1: Install Required Packages

Open Command Prompt in this folder and run:

```bash
pip install -r requirements.txt
```

### Step 2: Install Playwright Browser

```bash
playwright install chromium
```

---

## Usage

### Run the Script

```bash
python chatgpt_automation.py
```

### What Happens:

1. Browser opens automatically
2. Goes to ChatGPT (https://chat.openai.com/)
3. If not logged in, you have 30 seconds to login manually
4. Asks the question 3 times
5. Compares all responses
6. Shows results in terminal
7. Saves detailed report to JSON file

---

## Customize Your Tests

Edit `chatgpt_automation.py` at the bottom:

```python
validate_ai_responses(
    question="What is 2+2?",          # Your question here
    num_attempts=5,                    # How many times to ask
    expected_answer="4"                # Expected answer (optional)
)
```

### Example Questions to Test:

**Factual Questions:**
```python
validate_ai_responses(
    question="What is the capital of Japan?",
    num_attempts=3,
    expected_answer="Tokyo"
)
```

**Math Questions:**
```python
validate_ai_responses(
    question="What is 25 * 4?",
    num_attempts=3,
    expected_answer="100"
)
```

**Creative Questions (check consistency):**
```python
validate_ai_responses(
    question="Write a haiku about sunset",
    num_attempts=3,
    expected_answer=None  # No specific answer expected
)
```

---

## Understanding Results

### ✓ All Responses IDENTICAL
The AI gave the exact same answer all 3 times

### ✗ Responses DIFFERENT
The AI gave different answers each time

### ✓ Response contains expected answer
The answer is correct

### ✗ Response does not contain expected answer
The answer is incorrect or incomplete

---

## Output Files

Results are saved as JSON files in the same folder:
- `chatgpt_validation_20260203_143022.json`

Example report:
```json
{
  "question": "What is the capital of France?",
  "expected_answer": "Paris",
  "num_attempts": 3,
  "responses": [
    {
      "attempt": 1,
      "response": "The capital of France is Paris.",
      "timestamp": "2026-02-03T14:30:22"
    }
  ],
  "all_same": true
}
```

---

## Troubleshooting

### Issue: "Login required"
**Solution:** Script pauses for 30 seconds. Login to ChatGPT manually during this time.

### Issue: Response not captured
**Solution:** Increase wait time in the code:
```python
time.sleep(15)  # Change from 10 to 15 seconds
```

### Issue: Can't find textarea
**Solution:** ChatGPT interface may have changed. Update the selector in code.

---

## Notes

- First run requires manual ChatGPT login
- Each test creates a new chat to get fresh responses
- Wait times may need adjustment for longer responses
- ChatGPT's HTML structure may change over time

---

## Quick Start Guide

1. Open Command Prompt
2. Navigate to this folder:
   ```bash
   cd C:\TestClaudeFile\ai_validator
   ```
3. Install packages:
   ```bash
   pip install -r requirements.txt
   playwright install chromium
   ```
4. Run the script:
   ```bash
   python chatgpt_automation.py
   ```

---

**Happy Testing! 🚀**
