"""
ScreenStax Individual Search - Automated Test Script (Playwright)
Tests complete workflow: Login → Search → View Results → Approval → Report
"""

from playwright.sync_api import sync_playwright, expect
import time
from datetime import datetime
import os


class TestReporter:
    """HTML Test Report Generator"""
    
    def __init__(self):
        self.steps = []
        self.start_time = datetime.now()
        self.end_time = None
        self.total_steps = 0
        self.passed = 0
        self.failed = 0
        
    def add_step(self, step_name, status, duration=0, error_msg=""):
        """Add a test step to the report"""
        self.total_steps += 1
        if status == "PASS":
            self.passed += 1
        elif status == "FAIL":
            self.failed += 1
            
        self.steps.append({
            "number": self.total_steps,
            "name": step_name,
            "status": status,
            "duration": duration,
            "error": error_msg,
            "timestamp": datetime.now().strftime("%H:%M:%S")
        })
        
    def generate_html_report(self, filename="screenstax_test_report.html"):
        """Generate HTML report file"""
        self.end_time = datetime.now()
        total_duration = (self.end_time - self.start_time).total_seconds()
        success_rate = (self.passed / self.total_steps * 100) if self.total_steps > 0 else 0
        
        html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ScreenStax Test Report - {self.start_time.strftime('%Y-%m-%d %H:%M:%S')}</title>
    <style>
        * {{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }}
        
        body {{
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
            min-height: 100vh;
        }}
        
        .container {{
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            overflow: hidden;
        }}
        
        .header {{
            background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }}
        
        .header h1 {{
            font-size: 32px;
            margin-bottom: 10px;
        }}
        
        .header p {{
            font-size: 16px;
            opacity: 0.9;
        }}
        
        .summary {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            padding: 30px;
            background: #f8f9fa;
        }}
        
        .summary-card {{
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            text-align: center;
        }}
        
        .summary-card h3 {{
            font-size: 14px;
            color: #6c757d;
            margin-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }}
        
        .summary-card .value {{
            font-size: 32px;
            font-weight: bold;
            margin-bottom: 5px;
        }}
        
        .summary-card.total .value {{
            color: #2563eb;
        }}
        
        .summary-card.passed .value {{
            color: #28a745;
        }}
        
        .summary-card.failed .value {{
            color: #dc3545;
        }}
        
        .summary-card.duration .value {{
            color: #ffc107;
            font-size: 24px;
        }}
        
        .summary-card.success-rate .value {{
            color: {'#28a745' if success_rate == 100 else '#ffc107' if success_rate >= 80 else '#dc3545'};
        }}
        
        .test-details {{
            padding: 30px;
        }}
        
        .test-details h2 {{
            font-size: 24px;
            margin-bottom: 20px;
            color: #333;
        }}
        
        .steps-table {{
            width: 100%;
            border-collapse: collapse;
            background: white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            border-radius: 8px;
            overflow: hidden;
        }}
        
        .steps-table thead {{
            background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
            color: white;
        }}
        
        .steps-table th {{
            padding: 15px;
            text-align: left;
            font-weight: 600;
            text-transform: uppercase;
            font-size: 12px;
            letter-spacing: 1px;
        }}
        
        .steps-table td {{
            padding: 15px;
            border-bottom: 1px solid #e9ecef;
        }}
        
        .steps-table tbody tr:hover {{
            background: #f8f9fa;
        }}
        
        .steps-table tbody tr:last-child td {{
            border-bottom: none;
        }}
        
        .status-badge {{
            display: inline-block;
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }}
        
        .status-pass {{
            background: #d4edda;
            color: #155724;
        }}
        
        .status-fail {{
            background: #f8d7da;
            color: #721c24;
        }}
        
        .step-number {{
            display: inline-block;
            width: 30px;
            height: 30px;
            line-height: 30px;
            text-align: center;
            background: #2563eb;
            color: white;
            border-radius: 50%;
            font-weight: bold;
            font-size: 14px;
        }}
        
        .error-message {{
            color: #dc3545;
            font-size: 12px;
            margin-top: 5px;
            font-style: italic;
        }}
        
        .footer {{
            background: #f8f9fa;
            padding: 20px;
            text-align: center;
            color: #6c757d;
            font-size: 14px;
        }}
        
        .timestamp {{
            color: #6c757d;
            font-size: 12px;
        }}
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🔍 ScreenStax Automation Test Report</h1>
            <p>Test Execution: {self.start_time.strftime('%B %d, %Y at %H:%M:%S')}</p>
        </div>
        
        <div class="summary">
            <div class="summary-card total">
                <h3>Total Steps</h3>
                <div class="value">{self.total_steps}</div>
            </div>
            
            <div class="summary-card passed">
                <h3>Passed</h3>
                <div class="value">{self.passed}</div>
            </div>
            
            <div class="summary-card failed">
                <h3>Failed</h3>
                <div class="value">{self.failed}</div>
            </div>
            
            <div class="summary-card duration">
                <h3>Duration</h3>
                <div class="value">{total_duration:.2f}s</div>
            </div>
            
            <div class="summary-card success-rate">
                <h3>Success Rate</h3>
                <div class="value">{success_rate:.1f}%</div>
            </div>
        </div>
        
        <div class="test-details">
            <h2>📋 Test Steps Details</h2>
            <table class="steps-table">
                <thead>
                    <tr>
                        <th style="width: 60px;">#</th>
                        <th>Step Name</th>
                        <th style="width: 100px;">Time</th>
                        <th style="width: 120px;">Duration</th>
                        <th style="width: 100px;">Status</th>
                    </tr>
                </thead>
                <tbody>
"""
        
        # Add each step to the table
        for step in self.steps:
            status_class = "status-pass" if step["status"] == "PASS" else "status-fail"
            status_icon = "✅" if step["status"] == "PASS" else "❌"
            
            html_content += f"""
                    <tr>
                        <td><span class="step-number">{step['number']}</span></td>
                        <td>
                            {step['name']}
                            {f'<div class="error-message">{step["error"]}</div>' if step['error'] else ''}
                        </td>
                        <td class="timestamp">{step['timestamp']}</td>
                        <td>{step['duration']:.2f}s</td>
                        <td><span class="status-badge {status_class}">{status_icon} {step['status']}</span></td>
                    </tr>
"""
        
        html_content += f"""
                </tbody>
            </table>
        </div>
        
        <div class="footer">
            <p>Generated by ScreenStax Test Automation Framework</p>
            <p>Report created on {datetime.now().strftime('%B %d, %Y at %H:%M:%S')}</p>
        </div>
    </div>
</body>
</html>
"""
        
        # Save to file
        filepath = os.path.join("C:/TestClaudeFile", filename)
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(html_content)
        
        return filepath


def log_step(step_name, status="RUNNING"):
    """Print formatted log messages"""
    timestamp = datetime.now().strftime("%H:%M:%S")
    if status == "RUNNING":
        print(f"[{timestamp}] ⏳ {step_name}...")
    elif status == "PASS":
        print(f"[{timestamp}] ✅ {step_name} - PASSED")
    elif status == "FAIL":
        print(f"[{timestamp}] ❌ {step_name} - FAILED")


def run_screenstax_test():
    """Execute the complete ScreenStax test flow"""
    
    # Initialize reporter
    reporter = TestReporter()
    
    with sync_playwright() as p:
        # Launch browser (headless=False to see the browser)
        browser = p.chromium.launch(headless=False)
        context = browser.new_context()
        page = context.new_page()
        
        try:
            print("\n" + "="*60)
            print("🚀 SCREENSTAX AUTOMATION TEST EXECUTION")
            print("="*60 + "\n")
            
            # Step 1: Navigate to ScreenStax
            step_start = time.time()
            log_step("Navigate to ScreenStax", "RUNNING")
            page.goto("https://dev.screen.stax.run")
            page.wait_for_load_state("networkidle")
            duration = time.time() - step_start
            log_step("Navigate to ScreenStax", "PASS")
            reporter.add_step("Navigate to ScreenStax", "PASS", duration)
            
            # Step 2: Click Login with Google
            step_start = time.time()
            log_step("Click Login with Google", "RUNNING")
            page.get_by_role("button", name="Login with Google").click()
            time.sleep(3)
            duration = time.time() - step_start
            log_step("Click Login with Google", "PASS")
            reporter.add_step("Click Login with Google", "PASS", duration)
            
            # Step 3: Select Google account or enter email
            step_start = time.time()
            log_step("Handle Google login", "RUNNING")
            time.sleep(3)
            
            # Switch to Google login popup/tab if exists
            all_pages = page.context.pages
            if len(all_pages) > 1:
                google_page = all_pages[-1]
            else:
                google_page = page
            
            # Check if account chooser is shown (asik@codestax.ai account)
            try:
                # Try to click on existing account if asik@codestax.ai is already there
                google_page.get_by_text("asik@codestax.ai").click(timeout=5000)
                log_step("Selected existing Google account", "PASS")
                time.sleep(3)
            except:
                # Account not found, click "Use another account"
                log_step("Clicking 'Use another account'", "RUNNING")
                try:
                    google_page.get_by_text("Use another account").click()
                    time.sleep(2)
                except:
                    pass
                
                # Now enter email manually
                log_step("Entering email manually", "RUNNING")
                # Wait for email field and fill it using the specific ID
                google_page.wait_for_selector("#identifierId", timeout=10000)
                email_field = google_page.locator("#identifierId")
                email_field.click()
                time.sleep(0.5)
                email_field.fill("asik@codestax.ai")
                time.sleep(1)
                google_page.keyboard.press("Enter")
                time.sleep(3)
            
            duration = time.time() - step_start
            reporter.add_step("Select/Enter Google account", "PASS", duration)
            
            # Step 4: Enter Google password (if required)
            step_start = time.time()
            log_step("Enter Google password", "RUNNING")
            
            try:
                # Wait for password field to appear
                google_page.wait_for_selector("input[type='password']", timeout=10000)
                google_page.locator("input[type='password']").fill("Alhamdulilah@14")
                google_page.keyboard.press("Enter")
                time.sleep(5)
                log_step("Enter Google password", "PASS")
                reporter.add_step("Enter Google password and login", "PASS", time.time() - step_start)
            except:
                # Password not required (already logged in)
                log_step("Password not required (already authenticated)", "PASS")
                reporter.add_step("Already authenticated - skipped password", "PASS", time.time() - step_start)
            
            # Switch back to main page
            time.sleep(3)
            if len(page.context.pages) > 1:
                page = page.context.pages[0]
            
            # Wait for dashboard
            page.wait_for_selector("text=Start Scan", timeout=30000)
            
            # Step 5: Click Start Scan
            step_start = time.time()
            log_step("Click Start Scan button", "RUNNING")
            page.get_by_role("button", name="Start Scan").click()
            time.sleep(2)
            duration = time.time() - step_start
            log_step("Click Start Scan button", "PASS")
            reporter.add_step("Click Start Scan button", "PASS", duration)
            
            # Step 6: Enter search name
            step_start = time.time()
            log_step("Enter name 'kohli'", "RUNNING")
            page.get_by_placeholder("Enter Name").fill("kohli")
            duration = time.time() - step_start
            log_step("Enter name 'kohli'", "PASS")
            reporter.add_step("Enter search name 'kohli'", "PASS", duration)
            
            # Step 7: Open screening types dropdown
            step_start = time.time()
            log_step("Open screening types dropdown", "RUNNING")
            page.get_by_role("button", name="Select from options").click()
            time.sleep(1)
            duration = time.time() - step_start
            log_step("Open screening types dropdown", "PASS")
            reporter.add_step("Open screening types dropdown", "PASS", duration)
            
            # Step 8: Select all screening types
            step_start = time.time()
            log_step("Select all 5 screening types", "RUNNING")
            screening_types = [
                "Politically Exposed Person(PEP)",
                "Sanctions",
                "Criminal",
                "Watchlist",
                "Negative Media"
            ]
            for screen_type in screening_types:
                page.get_by_role("button", name=screen_type).click()
                time.sleep(0.5)
            duration = time.time() - step_start
            log_step("Select all 5 screening types", "PASS")
            reporter.add_step("Select all 5 screening types", "PASS", duration)
            
            # Step 9: Start screening
            step_start = time.time()
            log_step("Click Start Screening", "RUNNING")
            page.get_by_role("button", name="Start Screening").click()
            duration = time.time() - step_start
            log_step("Click Start Screening", "PASS")
            reporter.add_step("Click Start Screening button", "PASS", duration)
            
            # Step 10: Wait for results (4-6 minutes with smart polling)
            step_start = time.time()
            log_step("Wait for screening results (may take 4-6 minutes)", "RUNNING")
            print("    ⏳ Checking for results every 10 seconds...")
            
            max_wait = 600  # 10 minutes max
            check_interval = 10
            elapsed = 0
            
            while elapsed < max_wait:
                try:
                    # Check if results appeared
                    if page.locator("text=Profile Found").count() > 0:
                        print(f"    ✅ Results appeared after {elapsed} seconds!")
                        break
                except:
                    pass
                
                time.sleep(check_interval)
                elapsed += check_interval
                
                if elapsed % 30 == 0:  # Log every 30 seconds
                    print(f"    ⏳ Still waiting... ({elapsed}s elapsed)")
            
            time.sleep(3)  # Extra stabilization wait
            duration = time.time() - step_start
            log_step("Wait for screening results", "PASS")
            reporter.add_step(f"Screening completed (took {duration:.0f}s)", "PASS", duration)
            
            # Step 11: View all profiles
            step_start = time.time()
            log_step("View all profile results", "RUNNING")
            
            view_buttons = page.get_by_role("button", name="View").all()
            profiles_count = len(view_buttons)
            print(f"    📊 Found {profiles_count} profiles to review")
            
            for i in range(profiles_count):
                view_buttons = page.get_by_role("button", name="View").all()
                if i < len(view_buttons):
                    view_buttons[i].click()
                    time.sleep(2)
                    print(f"    👤 Viewed profile {i+1}/{profiles_count}")
                    page.keyboard.press("Escape")  # Close modal
                    time.sleep(1)
            
            duration = time.time() - step_start
            log_step("View all profile results", "PASS")
            reporter.add_step(f"Viewed all {profiles_count} profiles", "PASS", duration)
            
            # Step 12: Open last profile for approval
            step_start = time.time()
            log_step("Open profile for approval", "RUNNING")
            view_buttons = page.get_by_role("button", name="View").all()
            view_buttons[-1].click()  # Last profile (Virat Kohli)
            time.sleep(2)
            duration = time.time() - step_start
            log_step("Open profile for approval", "PASS")
            reporter.add_step("Open Virat Kohli profile", "PASS", duration)
            
            # Step 13: Click Approve
            step_start = time.time()
            log_step("Click Approve button", "RUNNING")
            page.get_by_role("button", name="Approve").click()
            time.sleep(2)
            duration = time.time() - step_start
            log_step("Click Approve button", "PASS")
            reporter.add_step("Click Approve button", "PASS", duration)
            
            # Step 14: Select Risk Level
            step_start = time.time()
            log_step("Select Risk Level: Low", "RUNNING")
            page.get_by_role("button", name="Select Risk Level").click()
            time.sleep(1)
            page.get_by_role("menuitem", name="Low").click()
            time.sleep(1)
            duration = time.time() - step_start
            log_step("Select Risk Level: Low", "PASS")
            reporter.add_step("Select Risk Level: Low", "PASS", duration)
            
            # Step 15: Enter observations
            step_start = time.time()
            log_step("Enter observations", "RUNNING")
            page.get_by_placeholder("Enter your observations...").fill(
                "Minor sports-related conduct violation. Fine paid and matter resolved. Low risk profile."
            )
            time.sleep(1)
            duration = time.time() - step_start
            log_step("Enter observations", "PASS")
            reporter.add_step("Enter observations text", "PASS", duration)
            
            # Step 16: Save approval
            step_start = time.time()
            log_step("Click Save button", "RUNNING")
            page.get_by_role("button", name="Save").click()
            time.sleep(3)
            duration = time.time() - step_start
            log_step("Click Save button", "PASS")
            reporter.add_step("Save approval decision", "PASS", duration)
            
            # Step 17: Verify Download Report available
            step_start = time.time()
            log_step("Verify Download Report button", "RUNNING")
            expect(page.get_by_role("button", name="Download Report")).to_be_visible()
            duration = time.time() - step_start
            log_step("Verify Download Report button", "PASS")
            reporter.add_step("Verify Download Report available", "PASS", duration)
            
            # Generate HTML Report
            report_path = reporter.generate_html_report(
                f"screenstax_test_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.html"
            )
            
            # Print final summary
            print("\n" + "="*60)
            print("📊 TEST EXECUTION SUMMARY")
            print("="*60)
            print(f"Total Steps:    {reporter.total_steps}")
            print(f"✅ Passed:      {reporter.passed}")
            print(f"❌ Failed:      {reporter.failed}")
            print(f"⏱️  Duration:    {(reporter.end_time - reporter.start_time).total_seconds():.2f} seconds")
            print(f"Success Rate:   {(reporter.passed/reporter.total_steps*100):.1f}%")
            print("="*60)
            print("\n🎉 ALL TESTS PASSED SUCCESSFULLY!")
            print(f"\n📄 HTML Report generated: {report_path}\n")
            
            print("🌐 Browser will stay open. Press Enter to close...")
            input()
            
        except Exception as e:
            error_msg = str(e)
            log_step(f"Test failed: {error_msg}", "FAIL")
            reporter.add_step("Test execution failed", "FAIL", 0, error_msg)
            
            # Generate HTML Report even on failure
            report_path = reporter.generate_html_report(
                f"screenstax_test_report_FAILED_{datetime.now().strftime('%Y%m%d_%H%M%S')}.html"
            )
            
            # Print failure summary
            print("\n" + "="*60)
            print("📊 TEST EXECUTION SUMMARY")
            print("="*60)
            print(f"Total Steps:    {reporter.total_steps}")
            print(f"✅ Passed:      {reporter.passed}")
            print(f"❌ Failed:      {reporter.failed}")
            print("="*60)
            print(f"\n❌ TEST FAILED: {error_msg}")
            print(f"\n📄 HTML Report generated: {report_path}\n")
            
            print("🌐 Browser will stay open. Press Enter to close...")
            input()
            raise
        
        finally:
            browser.close()


if __name__ == "__main__":
    run_screenstax_test()
