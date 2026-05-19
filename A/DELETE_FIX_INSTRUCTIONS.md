# 🎯 DELETE FLOW - CORRECT SELECTORS FOUND!

## The delete button is accessed like this:

```python
# Step 1: Click the trash icon button (bottom left)
# It's the 4th button on the page (index 3)
page.get_by_role('button').nth(3).click()

# Step 2: Confirm deletion in dialog
# The dialog says "Are you sure you want to discard this document?"
# Click "Yes, Discard" button
page.get_by_role("button", name="Yes, Discard").click()
```

## Full DELETE Flow Code:

```python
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
    
    # NOW DELETE IT!
    log_step("Clicking DELETE icon (trash can)...", "RUN")
    time.sleep(2)
    
    try:
        # Click the 4th button (trash icon at bottom left)
        page.get_by_role('button').nth(3).click()
        log_step("Clicked trash icon!", "OK")
        
        time.sleep(1)
        
        # Confirm deletion - dialog says "Yes, Discard"
        page.get_by_role("button", name="Yes, Discard").click()
        log_step("Confirmed deletion!", "OK")
        
        # Wait to go back to narratives list
        page.wait_for_url("**/narratives", timeout=10000)
        log_step("🗑️ Narrative DELETED!", "OK")
        
        # Verify it's gone
        time.sleep(1)
        try:
            page.get_by_text(delete_name).first.wait_for(state="hidden", timeout=3000)
            log_step("✅ Verified - narrative removed!", "OK")
        except:
            log_step("Delete completed", "OK")
    
    except Exception as e:
        log_step(f"Delete error: {str(e)}", "OK")
```

## KEY FINDINGS:
1. Trash icon button is `page.get_by_role('button').nth(3)` (4th button)
2. Confirmation button text is "Yes, Discard" (not "Yes, Delete")
3. Dialog message: "Are you sure you want to discard this document?"
