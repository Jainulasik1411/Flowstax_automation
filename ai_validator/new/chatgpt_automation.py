"""
ChatGPT Browser Automation - With CAPTCHA handling
"""

from playwright.sync_api import sync_playwright
import time
import json
from datetime import datetime


class ChatGPTAutomation:
    def __init__(self, headless=False):
        self.headless = headless
        self.browser = None
        self.page = None
        
    def start_browser(self):
        """Start browser"""
        print("Starting browser...")
        self.playwright = sync_playwright().start()
        self.browser = self.playwright.chromium.launch(headless=self.headless)
        self.page = self.browser.new_page()
        
        print("Navigating to ChatGPT...")
        self.page.goto("https://chatgpt.com/", wait_until="networkidle")
        print("Page loaded!")
        time.sleep(3)
        
    def handle_captcha(self):
        """Wait for CAPTCHA if present"""
        print("\nChecking for CAPTCHA...")
        
        # Check if Cloudflare CAPTCHA is present
        if self.page.query_selector('iframe[src*="challenges.cloudflare.com"]') or \
           self.page.query_selector('text="Verify you are human"'):
            print("\n" + "="*70)
            print("⚠ CAPTCHA DETECTED!")
            print("="*70)
            print("\nPlease complete the CAPTCHA manually in the browser window.")
            print("Click the checkbox to verify you are human.")
            print("\nWaiting 30 seconds for you to complete it...")
            print("="*70 + "\n")
            time.sleep(30)
        else:
            print("✓ No CAPTCHA detected")
        
    def wait_for_input(self):
        """Wait for input box"""
        print("Looking for input box...")
        
        for attempt in range(5):
            try:
                # Check for CAPTCHA first
                if attempt == 0:
                    self.handle_captcha()
                
                textarea = self.page.query_selector('#prompt-textarea')
                if textarea:
                    print("✓ Found input box!")
                    return True
                
                textarea = self.page.query_selector('textarea')
                if textarea:
                    print("✓ Found input box!")
                    return True
                
                contenteditable = self.page.query_selector('[contenteditable="true"]')
                if contenteditable:
                    print("✓ Found input!")
                    return True
                    
            except Exception as e:
                print(f"Attempt {attempt + 1}/5...")
                
            time.sleep(2)
        
        print("⚠ Could not find input, continuing...")
        return True
    
    def ask_question(self, question):
        """Send question"""
        try:
            print(f"\nAsking: '{question}'")
            
            # Try ID selector
            textarea = self.page.query_selector('#prompt-textarea')
            if not textarea:
                textarea = self.page.query_selector('textarea')
            
            if textarea:
                textarea.click()
                time.sleep(0.5)
                textarea.fill(question)
                time.sleep(0.5)
                textarea.press("Enter")
                print("✓ Question sent")
                print("Waiting 15 seconds for response...")
                time.sleep(15)
                return True
            else:
                print("✗ Could not find input")
                return False
                
        except Exception as e:
            print(f"✗ Error: {e}")
            return False
    
    def get_last_response(self):
        """Get response"""
        try:
            print("Extracting response...")
            time.sleep(2)
            
            # Try assistant role
            elements = self.page.query_selector_all('[data-message-author-role="assistant"]')
            if elements:
                response = elements[-1].inner_text()
                print("✓ Got response")
                return response
            
            # Try articles
            articles = self.page.query_selector_all('article')
            if articles and len(articles) > 1:  # Skip user message
                response = articles[-1].inner_text()
                print("✓ Got response")
                return response
            
            print("⚠ Could not extract response")
            self.page.screenshot(path=f"C:\\TestClaudeFile\\ai_validator\\debug_{int(time.time())}.png")
            return "Could not extract"
                
        except Exception as e:
            print(f"✗ Error: {e}")
            return None
    
    def clear_conversation(self):
        """Reload page"""
        print("\nReloading page...")
        try:
            self.page.reload(wait_until="networkidle")
            time.sleep(3)
            print("✓ Reloaded")
            return True
        except:
            return False
    
    def close_browser(self):
        """Close browser"""
        try:
            if self.browser:
                self.browser.close()
            if self.playwright:
                self.playwright.stop()
            print("\n✓ Browser closed")
        except:
            pass


def validate_ai_responses(question, num_attempts=3, expected_answer=None):
    """Main function"""
    automation = ChatGPTAutomation(headless=False)
    
    try:
        automation.start_browser()
        automation.wait_for_input()
        
        responses = []
        
        for i in range(num_attempts):
            print(f"\n{'='*70}")
            print(f"ATTEMPT {i+1}/{num_attempts}")
            print(f"{'='*70}")
            
            if automation.ask_question(question):
                response = automation.get_last_response()
                
                if response and "Could not extract" not in response:
                    responses.append({
                        'attempt': i+1,
                        'response': response,
                        'timestamp': datetime.now().isoformat()
                    })
                    
                    preview = response[:150] + "..." if len(response) > 150 else response
                    print(f"\nPreview:\n{preview}")
            
            if i < num_attempts - 1:
                automation.clear_conversation()
                # Check for CAPTCHA again after reload
                automation.handle_captcha()
                automation.wait_for_input()
        
        # Analysis
        print(f"\n{'='*70}")
        print("RESULTS")
        print(f"{'='*70}\n")
        
        if responses:
            print(f"Question: {question}")
            print(f"Successful: {len(responses)}/{num_attempts}\n")
            
            print("="*70)
            print("ALL RESPONSES:")
            print("="*70)
            for r in responses:
                print(f"\n--- Attempt {r['attempt']} ---")
                print(r['response'][:300])
                print()
            
            if len(responses) >= 2:
                print("="*70)
                print("CONSISTENCY:")
                print("="*70)
                
                first = responses[0]['response']
                all_same = all(r['response'] == first for r in responses)
                
                if all_same:
                    print("\n✓ IDENTICAL\n")
                else:
                    print("\n✗ DIFFERENT\n")
            
            if expected_answer:
                print("="*70)
                print("CORRECTNESS:")
                print("="*70)
                
                is_correct = expected_answer.lower() in responses[0]['response'].lower()
                print(f"\n{'✓' if is_correct else '✗'} Expected: {expected_answer}\n")
            
            # Save
            filename = f"validation_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
            filepath = f"C:\\TestClaudeFile\\ai_validator\\{filename}"
            
            with open(filepath, 'w', encoding='utf-8') as f:
                json.dump({
                    'question': question,
                    'responses': responses,
                    'timestamp': datetime.now().isoformat()
                }, f, indent=2)
            
            print("="*70)
            print(f"✓ Saved: {filename}")
            print("="*70)
            
        else:
            print("✗ No responses captured")
        
    except Exception as e:
        print(f"\n✗ ERROR: {e}")
    
    finally:
        input("\n\nPress ENTER to close...")
        automation.close_browser()


if __name__ == "__main__":
    print("\n" + "="*70)
    print("CHATGPT VALIDATOR")
    print("="*70 + "\n")
    
    validate_ai_responses(
        question="What is the capital of France?",
        num_attempts=3,
        expected_answer="Paris"
    )
