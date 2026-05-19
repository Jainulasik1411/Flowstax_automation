"""
Comms.AI Login Automation Script
This script automates the login process for uat.app.comms.ai
"""

from playwright.sync_api import sync_playwright
import time


def login_to_comms_ai():
    """
    Automates login to Comms.AI UAT environment
    """
    # Credentials
    url = "https://uat.app.comms.ai"
    username = "testuser@gmail.com"
    password = "jioMTe2Qjx"
    
    with sync_playwright() as p:
        # Launch browser
        browser = p.chromium.launch(headless=True)  # Set to True for headless mode
        context = browser.new_context()
        page = context.new_page()
        
        try:
            print(f"Navigating to {url}...")
            page.goto(url)
            
            # Wait for login page to load
            page.wait_for_load_state("networkidle")
            print("Login page loaded successfully")
            
            # Fill in username
            print("Entering username...")
            page.get_by_role("textbox", name="Enter Email").fill(username)
            
            # Fill in password
            print("Entering password...")
            page.get_by_role("textbox", name="Enter password").fill(password)
            
            # Click login button
            print("Clicking Login button...")
            page.get_by_role("button", name="Login").click()
            
            # Wait for navigation after login
            page.wait_for_url("**/narratives", timeout=10000)
            print("Login successful!")
            print(f"Current URL: {page.url}")
            
            # Take a screenshot of the logged-in page
            page.screenshot(path="comms_login_success.png")
            print("Screenshot saved as 'comms_login_success.png'")
            
            # Keep browser open for a few seconds to verify
            time.sleep(3)
            
        except Exception as e:
            print(f"An error occurred: {str(e)}")
            page.screenshot(path="comms_login_error.png")
            print("Error screenshot saved as 'comms_login_error.png'")
            raise
        
        finally:
            # Close browser
            browser.close()
            print("Browser closed")


if __name__ == "__main__":
    login_to_comms_ai()
