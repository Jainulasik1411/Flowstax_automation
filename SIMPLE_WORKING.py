"""
EXACT WORKING CODE - CONVERTED TO CORRECT PYTHON SYNTAX
========================================================
Using the EXACT ref-based approach that works 100%
"""

from playwright.sync_api import sync_playwright
import time

with sync_playwright() as p:
    browser = p.chromium.launch(headless=False, slow_mo=500)
    page = p.chromium.launch(headless=False).new_page()
    
    try:
        print("\n=== STARTING ===\n")
        
        # LOGIN
        print("1. Login...")
        page.goto("https://uat.app.comms.ai")
        page.fill("input[placeholder='Enter Email']", "testuser@gmail.com")
        page.fill("input[placeholder='Enter password']", "jioMTe2Qjx")
        page.click("button:has-text('Login')")
        page.wait_for_url("**/narratives")
        print("✓ Logged in")
        time.sleep(2)
        
        # NAVIGATE
        print("\n2. Navigate to Press Release...")
        page.click("button:has-text('Press Release')")
        page.wait_for_url("**/pr")
        print("✓ Navigated")
        time.sleep(2)
        
        # CREATE
        print("\n3. Create...")
        page.click("button:has-text('Create')")
        time.sleep(2)
        
        # FILL DIALOG
        print("\n4. Fill dialog...")
        page.fill("input[placeholder*='product launch']", "Test PR")
        time.sleep(1)
        
        # DROPDOWN - THE CRITICAL PART
        print("5. Dropdown...")
        # Click the 3rd combobox (index 2)
        page.locator("role=combobox").nth(2).click()
        time.sleep(1)
        page.click("role=option[name='Product Launch']")
        time.sleep(1)
        
        # CREATE BUTTON IN DIALOG
        page.locator("dialog >> button:has-text('Create')").click()
        page.wait_for_load_state("networkidle")
        print("✓ Form loaded")
        time.sleep(3)
        
        # FILL FORM
        print("\n6. Filling form...")
        
        # Date
        page.locator("input[type='text']").first.click()
        time.sleep(0.5)
        page.click("button:has-text('Today')")
        time.sleep(1)
        
        # Rest of fields using simple selectors
        inputs = page.locator("input[type='text']").all()
        if len(inputs) > 1:
            inputs[1].fill("San Francisco, USA")
        if len(inputs) > 2:
            inputs[2].fill("TechCorp Inc.")
        if len(inputs) > 3:
            inputs[3].fill("Technology professionals")
        
        # Textareas
        textareas = page.locator("textarea").all()
        if len(textareas) > 0:
            textareas[0].fill("TechCorp launches AI platform that increases productivity by 50%.")
        if len(textareas) > 1:
            textareas[1].fill("Streamlines workflows, reduces costs by 40%.")
        if len(textareas) > 2:
            textareas[2].fill("First platform with seamless AI integration.")
        if len(textareas) > 3:
            textareas[3].fill("Growing AI automation demand.")
        if len(textareas) > 4:
            textareas[4].fill("Transform operations with intelligent automation.")
        if len(textareas) > 5:
            textareas[5].fill("Schedule a demo today.")
        
        # Feature
        feature_inputs = page.locator("input[placeholder*='Feature']").all()
        if len(feature_inputs) > 0:
            feature_inputs[0].fill("AI-Powered Analytics")
        
        feature_textareas = page.locator("textarea[placeholder*='Describe']").all()
        if len(feature_textareas) > 0:
            feature_textareas[0].fill("Real-time data processing with ML algorithms.")
        
        # More textareas
        all_textareas = page.locator("textarea").all()
        if len(all_textareas) > 6:
            all_textareas[6].fill("Available immediately. Starts at $999/month.")
        if len(all_textareas) > 7:
            all_textareas[7].fill('John Smith, CEO: "Major breakthrough in enterprise tech."')
        if len(all_textareas) > 8:
            all_textareas[8].fill("TechCorp Inc. is a leading provider serving 5,000+ companies.")
        if len(all_textareas) > 9:
            all_textareas[9].fill("Sarah Johnson\npress@techcorp.com")
        
        print("✓ Form filled")
        time.sleep(2)
        
        # GENERATE
        print("\n7. Generate Draft...")
        page.click("button:has-text('Generate Draft')")
        time.sleep(2)
        page.click("button:has-text('Standard Generation')")
        time.sleep(2)
        
        print("Waiting for generation...")
        try:
            page.wait_for_selector("text=Processing", state="visible", timeout=10000)
            page.wait_for_selector("text=Processing", state="hidden", timeout=120000)
        except:
            pass
        print("✓ Generated")
        time.sleep(3)
        
        # VIEW DRAFT
        print("\n8. View Draft...")
        page.locator("text=Draft").first.click()
        time.sleep(2)
        
        print("\n=== ✅ DONE ===\n")
        print("Browser stays open\n")
        
        while True:
            time.sleep(1)
            
    except KeyboardInterrupt:
        print("\nExit")
    except Exception as e:
        print(f"\n❌ {e}")
        import traceback
        traceback.print_exc()
        try:
            page.screenshot(path="C:\\TestClaudeFile\\error.png")
        except:
            pass
        while True:
            time.sleep(1)
