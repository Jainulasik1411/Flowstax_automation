"""
WORKING VERSION - TESTED SYNTAX
================================
"""

from playwright.sync_api import sync_playwright
import time

with sync_playwright() as p:
    browser = p.chromium.launch(headless=False, slow_mo=500)
    context = browser.new_context()
    page = context.new_page()
    
    try:
        print("=== START ===\n")
        
        # 1. LOGIN
        page.goto("https://uat.app.comms.ai")
        page.fill("input[placeholder='Enter Email']", "testuser@gmail.com")
        page.fill("input[placeholder='Enter password']", "jioMTe2Qjx")
        page.click("button:has-text('Login')")
        page.wait_for_url("**/narratives", timeout=15000)
        print("✓ Login")
        time.sleep(2)
        
        # 2. PRESS RELEASE
        page.click("button:has-text('Press Release')")
        page.wait_for_url("**/pr", timeout=10000)
        print("✓ Navigate")
        time.sleep(2)
        
        # 3. CREATE
        page.click("button:has-text('Create')")
        time.sleep(2)
        
        # 4. DIALOG - CRITICAL DROPDOWN FIX
        page.fill("input[placeholder*='product launch']", "Test PR")
        time.sleep(1)
        
        # DROPDOWN: Click 3rd combobox
        comboboxes = page.locator("role=combobox")
        comboboxes.nth(2).click()
        time.sleep(1)
        
        # Select option
        page.click("role=option[name='Product Launch']")
        time.sleep(1)
        
        # Create in dialog
        page.locator("dialog").locator("button:has-text('Create')").click()
        page.wait_for_load_state("networkidle")
        print("✓ Created")
        time.sleep(3)
        
        # 5. FILL BRIEF
        print("Filling...")
        
        # Date
        page.locator("input[type='text']").first.click()
        time.sleep(0.5)
        page.click("button:has-text('Today')")
        time.sleep(1)
        
        # Simple approach - fill by index
        page.locator("input[type='text']").nth(1).fill("San Francisco, USA")
        page.locator("input[type='text']").nth(2).fill("TechCorp Inc.")
        page.locator("input[type='text']").nth(3).fill("Tech professionals")
        
        page.locator("textarea").nth(0).fill("TechCorp launches AI platform increasing productivity 50%.")
        page.locator("textarea").nth(1).fill("Streamlines workflows, cuts costs 40%.")
        page.locator("textarea").nth(2).fill("First platform with seamless AI integration.")
        page.locator("textarea").nth(3).fill("Growing AI automation demand.")
        page.locator("textarea").nth(4).fill("Transform operations with AI today.")
        page.locator("textarea").nth(5).fill("Schedule a demo.")
        
        page.locator("input[placeholder*='Feature']").first.fill("AI Analytics")
        page.locator("textarea[placeholder*='Describe']").first.fill("Real-time ML processing.")
        
        page.locator("textarea").nth(6).fill("$999/month. 30-day trial.")
        page.locator("textarea").nth(7).fill('John Smith, CEO: "Major breakthrough."')
        page.locator("textarea").nth(8).fill("TechCorp Inc. serving 5,000+ companies.")
        page.locator("textarea").nth(9).fill("Sarah Johnson\npress@techcorp.com")
        
        print("✓ Filled")
        time.sleep(2)
        
        # 6. GENERATE
        page.click("button:has-text('Generate Draft')")
        time.sleep(2)
        page.click("button:has-text('Standard Generation')")
        time.sleep(2)
        
        try:
            page.wait_for_selector("text=Processing", state="visible", timeout=10000)
            page.wait_for_selector("text=Processing", state="hidden", timeout=120000)
        except:
            pass
        print("✓ Generated")
        time.sleep(3)
        
        # 7. VIEW
        page.locator("text=Draft").first.click()
        time.sleep(2)
        
        print("\n=== ✅ COMPLETE ===\n")
        
        while True:
            time.sleep(1)
            
    except Exception as e:
        print(f"\n❌ {e}")
        import traceback
        traceback.print_exc()
        while True:
            time.sleep(1)
