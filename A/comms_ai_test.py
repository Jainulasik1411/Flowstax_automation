"""
Automated test script for Comms.ai platform
Performs login and creates a narrative with context and strategy
Generates HTML report for test execution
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
        
    def generate_html_report(self, filename="test_report.html"):
        """Generate HTML report file"""
        self.end_time = datetime.now()
        total_duration = (self.end_time - self.start_time).total_seconds()
        success_rate = (self.passed / self.total_steps * 100) if self.total_steps > 0 else 0
        
        html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Comms.AI Test Report - {self.start_time.strftime('%Y-%m-%d %H:%M:%S')}</title>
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
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
            color: #667eea;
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
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
            background: #667eea;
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
        
        @media print {{
            body {{
                background: white;
                padding: 0;
            }}
            
            .container {{
                box-shadow: none;
            }}
        }}
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🚀 Comms.AI Automation Test Report</h1>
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
            <p>Generated by Comms.AI Test Automation Framework</p>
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


def run_comms_ai_test():
    """Execute the complete Comms.ai test flow"""
    
    # Initialize reporter
    reporter = TestReporter()
    
    with sync_playwright() as p:
        # Launch browser
        browser = p.chromium.launch(headless=False)
        context = browser.new_context()
        page = context.new_page()
        
        try:
            print("\n" + "="*60)
            print("🚀 COMMS.AI AUTOMATION TEST EXECUTION")
            print("="*60 + "\n")
            
            # Step 1: Navigate
            step_start = time.time()
            log_step("Navigate to Comms.ai", "RUNNING")
            page.goto("https://uat.app.comms.ai")
            page.wait_for_load_state("networkidle")
            duration = time.time() - step_start
            log_step("Navigate to Comms.ai", "PASS")
            reporter.add_step("Navigate to Comms.ai", "PASS", duration)
            
            # Step 2: Login - Email
            step_start = time.time()
            log_step("Enter email", "RUNNING")
            page.get_by_role("textbox", name="Enter Email").fill("testuser@gmail.com")
            duration = time.time() - step_start
            log_step("Enter email", "PASS")
            reporter.add_step("Enter email address", "PASS", duration)
            
            # Step 3: Login - Password
            step_start = time.time()
            log_step("Enter password", "RUNNING")
            page.get_by_role("textbox", name="Enter password").fill("jioMTe2Qjx")
            duration = time.time() - step_start
            log_step("Enter password", "PASS")
            reporter.add_step("Enter password", "PASS", duration)
            
            # Step 4: Click Login
            step_start = time.time()
            log_step("Click Login button", "RUNNING")
            page.get_by_role("button", name="Login").click()
            page.wait_for_url("**/narratives", timeout=10000)
            duration = time.time() - step_start
            log_step("Click Login button", "PASS")
            reporter.add_step("Click Login and wait for redirect", "PASS", duration)
            
            # Step 5: Create Narrative
            step_start = time.time()
            log_step("Click Create button", "RUNNING")
            page.get_by_role("button", name="Create").click()
            duration = time.time() - step_start
            log_step("Click Create button", "PASS")
            reporter.add_step("Click Create Narrative button", "PASS", duration)
            
            # Step 6: Fill Narrative Name
            step_start = time.time()
            log_step("Fill narrative name", "RUNNING")
            page.get_by_role("textbox", name="eg: New product launch").fill("Test Automation Narrative")
            duration = time.time() - step_start
            log_step("Fill narrative name", "PASS")
            reporter.add_step("Fill narrative name", "PASS", duration)
            
            # Step 7: Submit Create Dialog
            step_start = time.time()
            log_step("Submit create dialog", "RUNNING")
            page.get_by_role("dialog").get_by_role("button", name="Create").click()
            page.wait_for_url("**/narrative/**", timeout=10000)
            duration = time.time() - step_start
            log_step("Submit create dialog", "PASS")
            reporter.add_step("Submit narrative creation", "PASS", duration)
            
            # Step 8: Fill Context
            step_start = time.time()
            log_step("Fill context description", "RUNNING")
            context_text = (
                "We are launching an innovative automation testing platform designed to help QA teams "
                "streamline their testing workflows. Our target audience consists of software development "
                "teams and QA professionals who face challenges with time-consuming manual testing processes. "
                "The platform addresses the urgent need for faster release cycles while maintaining high "
                "quality standards in modern agile environments."
            )
            page.get_by_role("textbox", name="[Start by describing the").fill(context_text)
            duration = time.time() - step_start
            log_step("Fill context description", "PASS")
            reporter.add_step("Fill context description", "PASS", duration)
            
            # Step 9: Generate Context
            step_start = time.time()
            log_step("Click Generate Context", "RUNNING")
            page.get_by_role("button", name="Generate Context").click()
            page.get_by_role("button", name="Standard Generation No").click()
            duration = time.time() - step_start
            log_step("Click Generate Context", "PASS")
            reporter.add_step("Click Generate Context (Standard)", "PASS", duration)
            
            # Step 10: Wait for Context Generation
            step_start = time.time()
            log_step("Wait for AI context generation (up to 60s)", "RUNNING")
            page.wait_for_selector("text=Generated Context Output", timeout=60000)
            duration = time.time() - step_start
            log_step("Wait for AI context generation", "PASS")
            reporter.add_step("AI Context Generation Complete", "PASS", duration)
            
            # Step 11: Continue to Strategy
            step_start = time.time()
            log_step("Continue to Strategy step", "RUNNING")
            page.get_by_role("button", name="Continue").click()
            page.wait_for_load_state("networkidle")
            duration = time.time() - step_start
            log_step("Continue to Strategy step", "PASS")
            reporter.add_step("Navigate to Strategy step", "PASS", duration)
            
            # Step 12: Fill Strategy
            step_start = time.time()
            log_step("Fill strategy description", "RUNNING")
            strategy_text = (
                "Our platform leverages AI-powered test generation to automatically create comprehensive "
                "test cases. We provide seamless integration with popular CI/CD pipelines, enabling "
                "continuous testing without workflow disruption. Our unique cloud-based infrastructure "
                "scales instantly to meet testing demands while reducing infrastructure costs by 60%."
            )
            page.get_by_role("textbox", name="[Start by describing the").fill(strategy_text)
            duration = time.time() - step_start
            log_step("Fill strategy description", "PASS")
            reporter.add_step("Fill strategy description", "PASS", duration)
            
            # Step 13: Generate Strategy
            step_start = time.time()
            log_step("Click Generate Strategy", "RUNNING")
            page.get_by_role("button", name="Generate Strategy").click()
            duration = time.time() - step_start
            log_step("Click Generate Strategy", "PASS")
            reporter.add_step("Click Generate Strategy", "PASS", duration)
            
            # Step 14: Wait for Strategy Generation
            step_start = time.time()
            log_step("Wait for AI strategy generation (up to 60s)", "RUNNING")
            page.wait_for_selector("text=Generated Strategy Output", timeout=60000)
            duration = time.time() - step_start
            log_step("Wait for AI strategy generation", "PASS")
            reporter.add_step("AI Strategy Generation Complete", "PASS", duration)
            
            # Step 15: Save as Draft
            step_start = time.time()
            log_step("Click Save as Draft", "RUNNING")
            page.get_by_role("button", name="Save as Draft").click()
            page.get_by_role("button", name="Yes, Save as Draft").click()
            duration = time.time() - step_start
            log_step("Click Save as Draft", "PASS")
            reporter.add_step("Save narrative as draft", "PASS", duration)
            
            # Step 16: Verify Navigation Back
            step_start = time.time()
            log_step("Verify return to narratives page", "RUNNING")
            page.wait_for_url("**/narratives", timeout=10000)
            duration = time.time() - step_start
            log_step("Verify return to narratives page", "PASS")
            reporter.add_step("Verify navigation to narratives list", "PASS", duration)
            
            # Step 17: Verify Narrative in List
            step_start = time.time()
            log_step("Verify narrative appears in list", "RUNNING")
            expect(page.get_by_text("Test Automation Narrative").first).to_be_visible()
            duration = time.time() - step_start
            log_step("Verify narrative appears in list", "PASS")
            reporter.add_step("Verify narrative in list", "PASS", duration)
            
            # Generate HTML Report
            report_path = reporter.generate_html_report(f"test_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.html")
            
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
            step_start = time.time()
            error_msg = str(e)
            log_step(f"Test failed: {error_msg}", "FAIL")
            reporter.add_step("Test execution failed", "FAIL", 0, error_msg)
            
            # Generate HTML Report even on failure
            report_path = reporter.generate_html_report(f"test_report_FAILED_{datetime.now().strftime('%Y%m%d_%H%M%S')}.html")
            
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
    run_comms_ai_test()
