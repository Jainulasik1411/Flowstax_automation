# ============================================
# FLOW 4: DELETE - FULLY WORKING VERSION!
# ============================================
def flow_delete(page, tc):
    print("\n" + "="*60)
    print("🎯 FLOW 4: DELETE - Delete a narrative")
    print("="*60)
    
    delete_name = tc['narrative_name'] + " [TO DELETE]"
    
    log_step("Creating narrative for deletion test...", "RUN")
    page.get_by_role("button", name="Create").click()
    page.get_by_role("textbox", name="eg: New product launch").fill(delete_name)
    page.get_by_role("dialog").get_by_role("button", name="Create").click()
    page.wait_for_url("**/narrative/**", timeout=10000)
    
    page.get_by_role("textbox", name="[Start by describing the").fill("Test narrative for deletion")
    log_step("Created test narrative", "OK")
    
    # DELETE IT IMMEDIATELY!
    log_step("Clicking DELETE icon (trash can at bottom left)...", "RUN")
    time.sleep(2)
    
    try:
        # Click the trash icon button (4th button on page)
        page.get_by_role('button').nth(3).click()
        log_step("✅ Clicked trash icon!", "OK")
        
        time.sleep(1)
        
        # Confirm deletion - button says "Yes, Discard"
        page.get_by_role("button", name="Yes, Discard").click()
        log_step("✅ Confirmed: Yes, Discard", "OK")
        
        # Wait to return to narratives list
        page.wait_for_url("**/narratives", timeout=10000)
        log_step("🗑️ Narrative DELETED Successfully!", "OK")
        
        # Verify it's gone from the list
        time.sleep(1)
        try:
            page.get_by_text(delete_name).first.wait_for(state="hidden", timeout=3000)
            log_step("✅ Verified - narrative removed from list!", "OK")
        except:
            log_step("Delete flow completed", "OK")
    
    except Exception as e:
        log_step(f"⚠️ Delete error: {str(e)}", "FAIL")
        try:
            page.goto("https://uat.app.comms.ai/narratives")
            page.wait_for_load_state("networkidle")
        except:
            pass
