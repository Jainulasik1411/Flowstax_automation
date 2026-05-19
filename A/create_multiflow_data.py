"""
Create Excel file with MULTI-FLOW test data for Comms.AI automation
Supports 6 different test flows!
"""
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment

# Create workbook
wb = openpyxl.Workbook()
ws = wb.active
ws.title = "TestCases"

# Define header with NEW "Flow Type" column!
headers = ["Test Case ID", "Test Name", "Flow Type", "Narrative Name", "Context", "Strategy", "Enabled"]
ws.append(headers)

# Style header row
header_fill = PatternFill(start_color="4472C4", end_color="4472C4", fill_type="solid")
header_font = Font(bold=True, color="FFFFFF", size=12)

for cell in ws[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(horizontal="center", vertical="center")

# Add test cases with DIFFERENT FLOWS!
test_cases = [
    [
        "TC-001",
        "Create and Save as Draft",
        "CREATE_DRAFT",  # Flow Type!
        "AI-Powered Product Launch 2026",
        "We are launching an innovative AI-powered automation testing platform designed to revolutionize QA workflows. Our target audience consists of software development teams and QA professionals facing time-consuming manual testing challenges. The platform addresses the urgent need for faster release cycles while maintaining high quality standards in modern agile environments.",
        "Our platform leverages cutting-edge AI technology to automatically generate comprehensive test cases. We provide seamless integration with popular CI/CD pipelines like Jenkins, GitHub Actions, and GitLab CI. Our unique cloud-based infrastructure scales instantly to meet testing demands while reducing infrastructure costs by 60% compared to traditional solutions.",
        True
    ],
    [
        "TC-002",
        "Create and Publish Immediately",
        "CREATE_PUBLISH",  # Different Flow!
        "Q1 2026 Digital Marketing Campaign",
        "We're planning a comprehensive digital marketing campaign to increase brand awareness among enterprise clients. Our target is Fortune 500 companies looking to modernize their testing infrastructure. The campaign will run throughout Q1 2026 with a focus on thought leadership and ROI demonstration.",
        "We will execute a multi-channel approach including LinkedIn advertising, industry webinars, case study publications, and strategic partnerships with DevOps influencers. Our content strategy emphasizes real-world success stories and quantifiable business outcomes. Budget allocation prioritizes high-intent channels with proven enterprise engagement.",
        True
    ],
    [
        "TC-003",
        "Edit Existing Narrative",
        "EDIT_EXISTING",  # Different Flow!
        "Enterprise Onboarding Optimization",
        "We need to streamline our enterprise customer onboarding process to reduce time-to-value from 30 days to 10 days. Current challenges include complex integration requirements, training needs, and custom configuration requests. Our target is to serve 50+ enterprise customers in 2026.",
        "Implementation of automated onboarding workflows with self-service configuration portals. Dedicated customer success managers for enterprise accounts. Comprehensive video tutorial library and interactive documentation. White-glove migration services for legacy system transitions.",
        True
    ],
    [
        "TC-004",
        "Delete Narrative",
        "DELETE",  # Different Flow!
        "Old Campaign to Delete",
        "This is an old marketing campaign that is no longer relevant. We need to clean up our narrative list by removing outdated campaigns. This test verifies that the delete functionality works correctly.",
        "Archive old campaigns systematically. Maintain data retention policies. Ensure deleted narratives are properly removed from all user views.",
        True
    ],
    [
        "TC-005",
        "Duplicate Existing Narrative",
        "DUPLICATE",  # Different Flow!
        "Cross-Platform Mobile Testing Initiative",
        "Expanding our test automation platform to support native mobile testing for iOS and Android applications. Target audience includes mobile app development teams struggling with device fragmentation and OS version compatibility. Market research shows 78% of mobile teams spend 40% of QA time on manual device testing.",
        "Develop cloud-based device farm with 500+ real devices covering major manufacturers and OS versions. AI-powered visual regression testing for UI consistency. Integration with popular mobile CI/CD tools like Fastlane and Bitrise. Real-time test execution with parallel testing capabilities across 50+ devices simultaneously.",
        True
    ],
    [
        "TC-006",
        "View/Verify Narrative Exists",
        "VIEW_ONLY",  # Different Flow!
        "Security Testing Enhancement",
        "Integrating advanced security testing capabilities into our platform to address growing cybersecurity concerns. Target customers are regulated industries (finance, healthcare, government) requiring automated compliance testing. Current gap in market for combined functional and security testing solutions.",
        "Partnership with leading security scanning vendors (Checkmarx, Snyk, Veracode). Automated OWASP Top 10 vulnerability detection. Built-in compliance reporting for SOC2, HIPAA, PCI-DSS standards. Real-time security alerts integrated with Slack and PagerDuty for immediate remediation.",
        True
    ]
]

# Add test data
for test_case in test_cases:
    ws.append(test_case)

# Adjust column widths
ws.column_dimensions['A'].width = 15  # Test Case ID
ws.column_dimensions['B'].width = 35  # Test Name
ws.column_dimensions['C'].width = 20  # Flow Type (NEW!)
ws.column_dimensions['D'].width = 40  # Narrative Name
ws.column_dimensions['E'].width = 80  # Context
ws.column_dimensions['F'].width = 80  # Strategy
ws.column_dimensions['G'].width = 12  # Enabled

# Enable text wrapping for long text columns
for row in ws.iter_rows(min_row=2, max_row=ws.max_row):
    for cell in row:
        cell.alignment = Alignment(wrap_text=True, vertical="top")

# Add color coding for different flow types
flow_colors = {
    "CREATE_DRAFT": "D4EDDA",      # Light Green
    "CREATE_PUBLISH": "D1ECF1",    # Light Blue
    "EDIT_EXISTING": "FFF3CD",     # Light Yellow
    "DELETE": "F8D7DA",            # Light Red
    "DUPLICATE": "E2E3E5",         # Light Gray
    "VIEW_ONLY": "D6D8DB"          # Light Gray
}

for row_idx, row in enumerate(ws.iter_rows(min_row=2, max_row=ws.max_row), start=2):
    flow_type = row[2].value  # Column C (Flow Type)
    if flow_type in flow_colors:
        # Color the Flow Type cell
        row[2].fill = PatternFill(start_color=flow_colors[flow_type], 
                                   end_color=flow_colors[flow_type], 
                                   fill_type="solid")

# Save workbook
wb.save("C:/TestClaudeFile/test_data_multiflow.xlsx")
print("✅ Multi-Flow Excel file created successfully!")
print(f"📂 Location: C:/TestClaudeFile/test_data_multiflow.xlsx")
print(f"📊 Added {len(test_cases)} test cases with 6 DIFFERENT FLOWS!")
print("\n🎯 Flow Types:")
print("  1. CREATE_DRAFT - Create and save as draft")
print("  2. CREATE_PUBLISH - Create and publish immediately")
print("  3. EDIT_EXISTING - Edit an existing narrative")
print("  4. DELETE - Delete a narrative")
print("  5. DUPLICATE - Duplicate an existing narrative")
print("  6. VIEW_ONLY - View/verify narrative exists")
