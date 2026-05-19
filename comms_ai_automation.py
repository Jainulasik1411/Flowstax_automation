"""
Comms.AI Automation Script
This script automates the login and narrative creation flow for uat.app.comms.ai
"""

from playwright.sync_api import sync_playwright, Page, expect
import time


class CommsAIAutomation:
    def __init__(self):
        self.base_url = "https://uat.app.comms.ai"
        self.username = "testuser@gmail.com"
        self.password = "jioMTe2Qjx"
        
    def run(self):
        with sync_playwright() as p:
            # Launch browser
            browser = p.chromium.launch(headless=False, slow_mo=500)
            context = browser.new_context(viewport={"width": 1920, "height": 1080})
            page = context.new_page()
            
            try:
                # Execute the automation flow
                self.login(page)
                self.create_narrative(page)
                self.generate_context(page)
                self.continue_to_strategy(page)
                
                print("✅ Automation completed successfully!")
                print("🌐 Browser will stay open. Press Ctrl+C to close...")
                
                # Keep browser open - wait for user input
                input("\nPress Enter to close the browser...")
                
            except Exception as e:
                print(f"❌ Error occurred: {str(e)}")
                import traceback
                traceback.print_exc()
                page.screenshot(path="C:\\TestClaudeFile\\error_screenshot.png")
                print("📸 Screenshot saved to: C:\\TestClaudeFile\\error_screenshot.png")
                
                # Keep browser open even on error
                input("\nPress Enter to close the browser...")
                
            finally:
                browser.close()
                print("👋 Browser closed")
    
    def login(self, page: Page):
        """Login to Comms.AI application"""
        print("🔐 Logging in...")
        
        # Navigate to the application
        page.goto(self.base_url)
        page.wait_for_load_state("networkidle")
        
        # Fill username
        email_input = page.get_by_role("textbox", name="Enter Email")
        email_input.fill(self.username)
        print("  ✓ Email entered")
        
        # Fill password
        password_input = page.get_by_role("textbox", name="Enter password")
        password_input.fill(self.password)
        print("  ✓ Password entered")
        
        # Click login button
        login_button = page.get_by_role("button", name="Login")
        login_button.click()
        print("  ✓ Login button clicked")
        
        # Wait for navigation to narratives page
        page.wait_for_url("**/narratives", timeout=30000)
        print("✅ Login successful")
    
    def create_narrative(self, page: Page):
        """Create a new narrative"""
        print("\n📝 Creating new narrative...")
        
        # Wait a moment for page to fully load
        time.sleep(3)
        
        # Click Create button
        create_button = page.get_by_role("button", name="Create")
        create_button.wait_for(state="visible", timeout=10000)
        create_button.click()
        print("  ✓ Create button clicked")
        
        # Wait for dialog to appear
        time.sleep(2)
        
        # Verify dialog is visible
        page.wait_for_selector("text=New Narrative", timeout=10000)
        print("  ✓ Dialog opened")
        
        # Try multiple locators for the input field
        input_field = None
        
        # List of XPath and CSS selectors to try
        selectors = [
            ("xpath", "//input[@placeholder='eg: New product launch overview']"),
            ("css", "input[placeholder='eg: New product launch overview']"),
            ("xpath", "//dialog//input"),
            ("css", "dialog input"),
            ("xpath", "//*[contains(text(), 'Document Name')]/following::input[1]"),
        ]
        
        for selector_type, selector in selectors:
            try:
                print(f"  🔍 Trying {selector_type}: {selector[:50]}...")
                if selector_type == "xpath":
                    input_field = page.locator(f"xpath={selector}")
                else:
                    input_field = page.locator(selector)
                
                input_field.wait_for(state="visible", timeout=3000)
                print(f"  ✓ Found input field using: {selector_type}")
                break
            except Exception as e:
                print(f"  ✗ Failed with {selector_type}")
                input_field = None
                continue
        
        if input_field is None:
            raise Exception("Could not locate document name input field with any selector")
        
        # Clear and fill the input
        input_field.click()
        time.sleep(0.5)
        input_field.fill("")
        time.sleep(0.5)
        input_field.type("Risk Assessment Test", delay=100)
        time.sleep(1)
        
        print("  ✓ Document name entered: 'Risk Assessment Test'")
        
        # Click Create button in dialog
        create_btn = page.locator("dialog").get_by_role("button", name="Create")
        create_btn.click()
        print("  ✓ Create button in dialog clicked")
        
        # Wait for navigation to narrative edit page
        page.wait_for_url("**/narrative/**", timeout=30000)
        time.sleep(2)
        print("✅ Narrative created")
    
    def generate_context(self, page: Page):
        """Fill in context and generate"""
        print("\n🤖 Generating context...")
        
        # Wait for page to load
        time.sleep(2)
        
        # Fill in the story description - try multiple selectors
        story_textbox = None
        selectors = [
            page.get_by_placeholder("[Start by describing the"),
            page.locator("textarea").first,
            page.locator("xpath=//textarea"),
        ]
        
        for selector in selectors:
            try:
                selector.wait_for(state="visible", timeout=5000)
                story_textbox = selector
                break
            except:
                continue
        
        if story_textbox is None:
            raise Exception("Could not find story textbox")
        
        context_text = """We are developing a comprehensive risk assessment framework for enterprise cybersecurity initiatives. Our target audience includes CISOs, IT security managers, and compliance officers facing increasing threats from ransomware, data breaches, and regulatory pressure. The market lacks integrated risk assessment tools that combine technical vulnerability analysis with business impact modeling. Organizations urgently need a solution that provides real-time risk visibility, automated compliance reporting, and actionable mitigation strategies to protect critical assets and maintain stakeholder trust."""
        
        story_textbox.click()
        story_textbox.fill(context_text)
        print("  ✓ Context text entered")
        
        time.sleep(2)
        
        # Click Generate Context button
        generate_button = page.get_by_role("button", name="Generate Context")
        generate_button.wait_for(state="visible", timeout=10000)
        generate_button.click()
        print("  ✓ Generate Context clicked")
        
        # Wait for Dynamic Intelligence dialog
        time.sleep(3)
        page.wait_for_selector("text=Dynamic Intelligence", timeout=15000)
        print("  ✓ Dynamic Intelligence dialog appeared")
        
        # Click Standard Generation (no credits)
        standard_gen_button = page.get_by_role("button", name="Standard Generation")
        standard_gen_button.click()
        print("  ✓ Standard Generation selected")
        
        # Wait for context generation (this may take some time)
        print("  ⏳ Waiting for context generation (this may take 1-2 minutes)...")
        
        # Wait for "Continue" button to appear (indicates generation is complete)
        page.wait_for_selector("button:has-text('Continue')", timeout=180000)
        
        print("✅ Context generated successfully")
    
    def continue_to_strategy(self, page: Page):
        """Continue to strategy section"""
        print("\n➡️ Moving to strategy section...")
        
        time.sleep(2)
        
        # Click Continue button
        continue_button = page.get_by_role("button", name="Continue")
        continue_button.click()
        print("  ✓ Continue button clicked")
        
        # Wait for strategy section to load
        time.sleep(3)
        page.wait_for_selector("text=How will you respond to these challenges?", timeout=15000)
        
        print("✅ Reached strategy section")


def main():
    """Main execution function"""
    print("=" * 60)
    print("Comms.AI Automation Script")
    print("=" * 60)
    automation = CommsAIAutomation()
    automation.run()


if __name__ == "__main__":
    main()
