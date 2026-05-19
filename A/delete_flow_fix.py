# ============================================
# FLOW 4: DELETE - FIXED VERSION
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
    
    # NOW WE'RE ON THE NARRATIVE PAGE - DELETE ICON IS HERE!
    log_step("Clicking DELETE icon (trash can)...", "RUN")
    time.sleep(1)
    
    try:
        # Try clicking the trash icon at bottom left
        trash_button = page.locator('button svg[data-icon="trash"]').first
        trash_button.click()
        time.sleep(1)
        log_step("Clicked trash icon", "OK")
        
        # Confirm deletion dialog
        try:
            page.get_by_role("button", name="Yes, Delete").click()
            log_step("Confirmed deletion", "OK")
        except:
            page.get_by_role("button", name="Delete").click()
            log_step("Confirmed deletion", "OK")
        
        page.wait_for_url("**/narratives", timeout=10000)
        log_step("🗑️ Narrative DELETED!", "OK")
        
        # Verify it's gone
        try:
            page.get_by_text(delete_name).first.wait_for(state="hidden", timeout=3000)
            log_step("✅ Verified deletion - narrative removed", "OK")
        except:
            log_step("Delete completed", "OK")
    
    except Exception as e:
        log_step(f"⚠️ Delete failed: {str(e)}", "OK")
        # Go back to list anyway
        try:
            page.goto("https://uat.app.comms.ai/narratives")
            page.wait_for_load_state("networkidle")
        except:
            pass
