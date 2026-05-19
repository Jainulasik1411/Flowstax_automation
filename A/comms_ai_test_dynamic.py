"""
Dynamic Comms.AI Test Automation Framework
Supports multiple users, environments, and data-driven testing
Reads credentials from .env and test data from Excel/JSON
"""

from playwright.sync_api import sync_playwright, expect
import time
from datetime import datetime
import os
import json
from dotenv import load_dotenv
import openpyxl
from pathlib import Path


class ConfigManager:
    """Manages configuration from multiple sources"""
    
    def __init__(self):
        # Load environment variables from .env file
        load_dotenv()
        
        # Load JSON config
        config_path = Path("C:/TestClaudeFile/config.json")
        with open(config_path, 'r') as f:
            self.config = json.load(f)
    
    def get_env(self, key, default=None):
        """Get environment variable"""
        return os.getenv(key, default)
    
    def get_config(self, *keys):
        """Get nested config value"""
        value = self.config
        for key in keys:
            value = value.get(key, {})
        return value
    
    def get_user_credentials(self, user_key="TEST"):
        """Get user credentials from environment"""
        email = self.get_env(f"{user_key}_EMAIL")
        password = self.get_env(f"{user_key}_PASSWORD")
        return email, password
    
    def get_environment_url(self, env_name=None):
        """Get URL for specified environment"""
        if not env_name:
            env_name = self.get_config("test_settings", "default_environment")
        return self.get_config("environments", env_name, "url")


class TestDataManager:
    """Manages test data from Excel files"""
    
    def __init__(self, excel_path=None):
        self.excel_path = excel_path or "C:/TestClaudeFile/test_data.xlsx"
        self.test_cases = []
        self.load_test_data()
    
    def load_test_data(self):
        """Load test cases from Excel file"""
        if not os.path.exists(self.excel_path):
            print(f"⚠️  Warning: Test data file not found: {self.excel_path}")
            return
        
        try:
            workbook = openpyxl.load_workbook(self.excel_path)
            sheet = workbook['TestCases']
            
            # Skip header row
            for row in sheet.iter_rows(min_row=2, values_only=True):
                if row[0]:  # If test case ID exists
                    test_case = {
                        'id': row[0],
                        'name': row[1],
                        'narrative_name': row[2],
                        'context': row[3],
                        'strategy': row[4],
                        'enabled': row[5] if len(row) > 5 else True
                    }
                    if test_case['enabled']:
                        self.test_cases.append(test_case)
            
            print(f"📊 Loaded {len(self.test_cases)} test cases from Excel")
            
        except Exception as e:
            print(f"❌ Error loading test data: {e}")
    
    def get_test_case(self, index=0):
        """Get specific test case by index"""
        if self.test_cases and index < len(self.test_cases):
            return self.test_cases[index]
        return None
    
    def get_all_test_cases(self):
        """Get all enabled test cases"""
        return self.test_cases


class TestReporter:
    """Enhanced HTML Test Report Generator"""
    
    def __init__(self, config_manager):
        self.config = config_manager
        self.steps = []
        self.start_time = datetime.now()
        self.end_time = None
        self.total_steps = 0
        self.passed = 0
        self.failed = 0
        self.test_info = {}
        
    def set_test_info(self, **kwargs):
        """Set test metadata"""
        self.test_info.update(kwargs)
        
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
        
    def generate_html_report(self, filename=None):
        """Generate HTML report file"""
        self.end_time = datetime.now()
        total_duration = (self.end_time - self.start_time).total_seconds()
        success_rate = (self.passed / self.total_steps * 100) if self.total_steps > 0 else 0
        
        if not filename:
            timestamp = datetime.now().strftime(self.config.get_config("reporting", "timestamp_format"))
            filename = f"test_report_{timestamp}.html"
        
        # Get test metadata
        environment = self.test_info.get('environment', 'N/A')
        user_email = self.test_info.get('user_email', 'N/A')
        test_case_id = self.test_info.get('test_case_id', 'N/A')
        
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
        
        .test-metadata {{
            background: #f8f9fa;
            padding: 20px 30px;
            border-bottom: 2px solid #e9ecef;
        }}
        
        .metadata-grid {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
        }}
        
        .metadata-item {{
            display: flex;
            flex-direction: column;
        }}
        
        .metadata-label {{
            font-size: 12px;
            color: #6c757d;
            text-transform: uppercase;
            font-weight: 600;
            margin-bottom: 5px;
        }}
        
        .metadata-value {{
            font-size: 16px;
            color: #333;
            font-weight: 500;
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
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🚀 Comms.AI Dynamic Test Report</h1>
            <p>Test Execution: {self.start_time.strftime('%B %d, %Y at %H:%M:%S')}</p>
        </div>
        
        <div class="test-metadata">
            <div class="metadata-grid">
                <div class="metadata-item">
                    <span class="metadata-label">Test Case ID</span>
                    <span class="metadata-value">{test_case_id}</span>
                </div>
                <div class="metadata-item">
                    <span class="metadata-label">Environment</span>
                    <span class="metadata-value">{environment}</span>
                </div>
                <div class="metadata-item">
                    <span class="metadata-label">Test User</span>
                    <span class="metadata-value">{user_email}</span>
                </div>
                <div class="metadata-item">
                    <span class="metadata-label">Framework</span>
                    <span class="metadata-value">Dynamic Data-Driven</span>
                </div>
            </div>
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
            <p>🎯 Dynamic Test Automation Framework - Config-Driven | Data-Driven | Environment-Agnostic</p>
            <p>Report generated on {datetime.now().strftime('%B %d, %Y at %H:%M:%S')}</p>
        </div>
    </div>
</body>
</html>
"""
        
        # Create reports directory if it doesn't exist
        report_dir = self.config.get_config("reporting", "output_directory")
        os.makedirs(report_dir, exist_ok=True)
        
        # Save to file
        filepath = os.path.join(report_dir, filename)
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


def run_comms_ai_test_dynamic(user_key="TEST", environment="UAT", test_case_index=0):
    """
    Execute dynamic test with configurable parameters
    
    Args:
        user_key: User credential key (TEST, USER2, USER3)
        environment: Target environment (UAT, PROD)
        test_case_index: Index of test case from Excel file
    """
    
    # Initialize managers
    config = ConfigManager()
    data_manager = TestDataManager()
    reporter = TestReporter(config)
    
    # Get credentials and URL
    email, password = config.get_user_credentials(user_key)
    base_url = config.get_environment_url(environment)
    
    # Get test data
    test_case = data_manager.get_test_case(test_case_index)
    
    if not test_case:
        print("❌ No test data found! Using defaults...")
        test_case = {
            'id': 'DEFAULT-001',
            'name': 'Default Test',
            'narrative_name': 'Dynamic Test Narrative',
            'context': 'Default context for testing',
            'strategy': 'Default strategy for testing'
        }
    
    # Set test metadata
    reporter.set_test_info(
        test_case_id=test_case['id'],
        environment=environment,
        user_email=email
    )
    
    if not email or not password:
        print(f"❌ Credentials not found for user key: {user_key}")
        print("Please check your .env file!")
        return
    
    with sync_playwright() as p:
        # Launch browser
        headless = config.get_config("test_settings", "headless")
        browser = p.chromium.launch(headless=headless)
        context = browser.new_context()
        page = context.new_page()
        
        try:
            print("\n" + "="*70)
            print("🚀 COMMS.AI DYNAMIC TEST EXECUTION")
            print("="*70)
            print(f"📧 User: {email}")
            print(f"🌍 Environment: {environment} ({base_url})")
            print(f"📊 Test Case: {test_case['id']} - {test_case['name']}")
            print("="*70 + "\n")
            
            # Step 1: Navigate
            step_start = time.time()
            log_step("Navigate to Comms.ai", "RUNNING")
            page.goto(base_url)
            page.wait_for_load_state("networkidle")
            duration = time.time() - step_start
            log_step("Navigate to Comms.ai", "PASS")
            reporter.add_step(f"Navigate to {environment}", "PASS", duration)
            
            # Step 2: Login - Email
            step_start = time.time()
            log_step(f"Enter email: {email}", "RUNNING")
            page.get_by_role("textbox", name="Enter Email").fill(email)
            duration = time.time() - step_start
            log_step("Enter email", "PASS")
            reporter.add_step("Enter email address", "PASS", duration)
            
            # Step 3: Login - Password
            step_start = time.time()
            log_step("Enter password", "RUNNING")
            page.get_by_role("textbox", name="Enter password").fill(password)
            duration = time.time() - step_start
            log_step("Enter password", "PASS")
            reporter.add_step("Enter password", "PASS", duration)
            
            # Step 4: Click Login
            step_start = time.time()
            log_step("Click Login button", "RUNNING")
            page.get_by_role("button", name="Login").click()
            page.wait_for_url("**/narratives", timeout=config.get_config("wait_times", "page_load_timeout"))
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
            
            # Step 6: Fill Narrative Name (from test data)
            step_start = time.time()
            narrative_name = test_case['narrative_name']
            log_step(f"Fill narrative name: {narrative_name}", "RUNNING")
            page.get_by_role("textbox", name="eg: New product launch").fill(narrative_name)
            duration = time.time() - step_start
            log_step("Fill narrative name", "PASS")
            reporter.add_step(f"Fill narrative name: {narrative_name}", "PASS", duration)
            
            # Step 7: Submit Create Dialog
            step_start = time.time()
            log_step("Submit create dialog", "RUNNING")
            page.get_by_role("dialog").get_by_role("button", name="Create").click()
            page.wait_for_url("**/narrative/**", timeout=config.get_config("wait_times", "page_load_timeout"))
            duration = time.time() - step_start
            log_step("Submit create dialog", "PASS")
            reporter.add_step("Submit narrative creation", "PASS", duration)
            
            # Step 8: Fill Context (from test data)
            step_start = time.time()
            context_text = test_case['context']
            log_step("Fill context description (from test data)", "RUNNING")
            page.get_by_role("textbox", name="[Start by describing the").fill(context_text)
            duration = time.time() - step_start
            log_step("Fill context description", "PASS")
            reporter.add_step("Fill context description (dynamic)", "PASS", duration)
            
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
            page.wait_for_selector("text=Generated Context Output", 
                                  timeout=config.get_config("wait_times", "ai_generation_timeout"))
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
            
            # Step 12: Fill Strategy (from test data)
            step_start = time.time()
            strategy_text = test_case['strategy']
            log_step("Fill strategy description (from test data)", "RUNNING")
            page.get_by_role("textbox", name="[Start by describing the").fill(strategy_text)
            duration = time.time() - step_start
            log_step("Fill strategy description", "PASS")
            reporter.add_step("Fill strategy description (dynamic)", "PASS", duration)
            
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
            page.wait_for_selector("text=Generated Strategy Output", 
                                  timeout=config.get_config("wait_times", "ai_generation_timeout"))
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
            page.wait_for_url("**/narratives", timeout=config.get_config("wait_times", "page_load_timeout"))
            duration = time.time() - step_start
            log_step("Verify return to narratives page", "PASS")
            reporter.add_step("Verify navigation to narratives list", "PASS", duration)
            
            # Step 17: Verify Narrative in List
            step_start = time.time()
            log_step(f"Verify narrative '{narrative_name}' appears in list", "RUNNING")
            expect(page.get_by_text(narrative_name).first).to_be_visible()
            duration = time.time() - step_start
            log_step("Verify narrative appears in list", "PASS")
            reporter.add_step("Verify narrative in list", "PASS", duration)
            
            # Generate HTML Report
            report_path = reporter.generate_html_report()
            
            # Print final summary
            print("\n" + "="*70)
            print("📊 TEST EXECUTION SUMMARY")
            print("="*70)
            print(f"Test Case:      {test_case['id']} - {test_case['name']}")
            print(f"Environment:    {environment}")
            print(f"User:           {email}")
            print(f"Total Steps:    {reporter.total_steps}")
            print(f"✅ Passed:      {reporter.passed}")
            print(f"❌ Failed:      {reporter.failed}")
            print(f"⏱️  Duration:    {(reporter.end_time - reporter.start_time).total_seconds():.2f} seconds")
            print(f"Success Rate:   {(reporter.passed/reporter.total_steps*100):.1f}%")
            print("="*70)
            print("\n🎉 ALL TESTS PASSED SUCCESSFULLY!")
            print(f"\n📄 HTML Report: {report_path}\n")
            
            print("🌐 Browser will stay open. Press Enter to close...")
            input()
            
        except Exception as e:
            error_msg = str(e)
            log_step(f"Test failed: {error_msg}", "FAIL")
            reporter.add_step("Test execution failed", "FAIL", 0, error_msg)
            
            # Generate HTML Report even on failure
            report_path = reporter.generate_html_report()
            
            # Print failure summary
            print("\n" + "="*70)
            print("📊 TEST EXECUTION SUMMARY")
            print("="*70)
            print(f"Total Steps:    {reporter.total_steps}")
            print(f"✅ Passed:      {reporter.passed}")
            print(f"❌ Failed:      {reporter.failed}")
            print("="*70)
            print(f"\n❌ TEST FAILED: {error_msg}")
            print(f"\n📄 HTML Report: {report_path}\n")
            
            print("🌐 Browser will stay open. Press Enter to close...")
            input()
            raise
        
        finally:
            browser.close()


def run_all_test_cases(user_key="TEST", environment="UAT"):
    """Run all test cases from Excel file"""
    data_manager = TestDataManager()
    test_cases = data_manager.get_all_test_cases()
    
    print(f"\n🚀 Running {len(test_cases)} test cases...")
    
    for index, test_case in enumerate(test_cases):
        print(f"\n{'='*70}")
        print(f"Running Test Case {index + 1}/{len(test_cases)}: {test_case['id']}")
        print(f"{'='*70}\n")
        
        try:
            run_comms_ai_test_dynamic(user_key, environment, index)
        except Exception as e:
            print(f"❌ Test case {test_case['id']} failed: {e}")
            continue


if __name__ == "__main__":
    # Example usage:
    
    # Option 1: Run with default test user and UAT environment
    run_comms_ai_test_dynamic()
    
    # Option 2: Run with different user
    # run_comms_ai_test_dynamic(user_key="USER2", environment="UAT")
    
    # Option 3: Run specific test case from Excel
    # run_comms_ai_test_dynamic(user_key="TEST", environment="UAT", test_case_index=0)
    
    # Option 4: Run all test cases
    # run_all_test_cases(user_key="TEST", environment="UAT")
