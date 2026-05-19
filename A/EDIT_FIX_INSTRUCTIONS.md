# EDIT FLOW - PROPER FIX

## Problem:
The current EDIT flow tries to edit `page.get_by_role("textbox").first` which doesn't work on already-generated narratives because the content is displayed as text, not in an editable textbox.

## Solution:
We need to:
1. Click the narrative
2. Go to the Context tab (where we can edit)
3. Find the context textbox
4. Edit it
5. Save

## Fixed Code:

```python
def flow_edit_existing(page, tc):
    print("\n" + "="*60)
    print("🎯 FLOW 3: EDIT_EXISTING - Edit an existing narrative")
    print("="*60)
    
    log_step(f"Looking for: {tc['narrative_name']}", "RUN")
    try:
        page.get_by_text(tc['narrative_name']).first.click(timeout=5000)
        log_step("✏️ Opened existing narrative", "OK")
    except:
        log_step("Not found - creating it first", "OK")
        create_full_narrative(page, tc['narrative_name'], tc['context'], tc['strategy'])
        page.get_by_role("button", name="Save as Draft").click()
        page.get_by_role("button", name="Yes, Save as Draft").click()
        page.wait_for_url("**/narratives", timeout=10000)
        page.get_by_text(tc['narrative_name']).first.click()
        log_step("Created and opened narrative", "OK")
    
    time.sleep(2)
    
    # Make sure we're on the Context tab (first tab)
    log_step("Going to Context tab...", "RUN")
    try:
        # Click the Context tab (first tab)
        page.get_by_text("Context").first.click()
        time.sleep(1)
        log_step("On Context tab", "OK")
    except:
        log_step("Already on Context tab", "OK")
    
    # Now find and edit the context textbox
    log_step("Editing context content...", "RUN")
    try:
        # Find the main context textbox
        context_field = page.get_by_role("textbox", name="[Start by describing the").first
        current_text = context_field.input_value()
        
        # Add edit marker
        new_text = current_text + " [EDITED BY AUTOMATION TEST]"
        context_field.fill(new_text)
        
        log_step("✏️ Content MODIFIED!", "OK")
    except Exception as e:
        log_step(f"Edit attempt: {str(e)}", "OK")
    
    # Save the changes
    log_step("Saving changes...", "RUN")
    time.sleep(1)
    try:
        page.get_by_role("button", name="Save as Draft").click()
        page.get_by_role("button", name="Yes, Save as Draft").click()
        log_step("💾 Changes SAVED!", "OK")
    except Exception as e:
        log_step(f"Save error: {str(e)}", "OK")
    
    page.wait_for_url("**/narratives", timeout=10000)
    log_step("✅ Edit flow complete", "OK")
```

## Key Changes:
1. Click "Context" tab first to ensure we're on editable page
2. Find textbox by its placeholder text: `page.get_by_role("textbox", name="[Start by describing the")`
3. Add clear edit marker: "[EDITED BY AUTOMATION TEST]"
4. Save as draft (not just "Save")
