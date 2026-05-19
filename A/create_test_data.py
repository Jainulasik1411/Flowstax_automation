"""
Create Excel file with test data for Comms.AI automation
"""
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment

# Create workbook
wb = openpyxl.Workbook()
ws = wb.active
ws.title = "TestCases"

# Define header
headers = ["Test Case ID", "Test Name", "Narrative Name", "Context", "Strategy", "Enabled"]
ws.append(headers)

# Style header row
header_fill = PatternFill(start_color="4472C4", end_color="4472C4", fill_type="solid")
header_font = Font(bold=True, color="FFFFFF", size=12)

for cell in ws[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(horizontal="center", vertical="center")

# Add test cases
test_cases = [
    [
        "TC-001",
        "New Product Launch Narrative",
        "AI-Powered Product Launch 2026",
        "We are launching an innovative AI-powered automation testing platform designed to revolutionize QA workflows. Our target audience consists of software development teams and QA professionals facing time-consuming manual testing challenges. The platform addresses the urgent need for faster release cycles while maintaining high quality standards in modern agile environments.",
        "Our platform leverages cutting-edge AI technology to automatically generate comprehensive test cases. We provide seamless integration with popular CI/CD pipelines like Jenkins, GitHub Actions, and GitLab CI. Our unique cloud-based infrastructure scales instantly to meet testing demands while reducing infrastructure costs by 60% compared to traditional solutions.",
        True
    ],
    [
        "TC-002",
        "Marketing Campaign Strategy",
        "Q1 2026 Digital Marketing Campaign",
        "We're planning a comprehensive digital marketing campaign to increase brand awareness among enterprise clients. Our target is Fortune 500 companies looking to modernize their testing infrastructure. The campaign will run throughout Q1 2026 with a focus on thought leadership and ROI demonstration.",
        "We will execute a multi-channel approach including LinkedIn advertising, industry webinars, case study publications, and strategic partnerships with DevOps influencers. Our content strategy emphasizes real-world success stories and quantifiable business outcomes. Budget allocation prioritizes high-intent channels with proven enterprise engagement.",
        True
    ],
    [
        "TC-003",
        "Customer Onboarding Process",
        "Enterprise Onboarding Optimization",
        "We need to streamline our enterprise customer onboarding process to reduce time-to-value from 30 days to 10 days. Current challenges include complex integration requirements, training needs, and custom configuration requests. Our target is to serve 50+ enterprise customers in 2026.",
        "Implementation of automated onboarding workflows with self-service configuration portals. Dedicated customer success managers for enterprise accounts. Comprehensive video tutorial library and interactive documentation. White-glove migration services for legacy system transitions.",
        True
    ],
    [
        "TC-004",
        "Mobile App Testing Strategy",
        "Cross-Platform Mobile Testing Initiative",
        "Expanding our test automation platform to support native mobile testing for iOS and Android applications. Target audience includes mobile app development teams struggling with device fragmentation and OS version compatibility. Market research shows 78% of mobile teams spend 40% of QA time on manual device testing.",
        "Develop cloud-based device farm with 500+ real devices covering major manufacturers and OS versions. AI-powered visual regression testing for UI consistency. Integration with popular mobile CI/CD tools like Fastlane and Bitrise. Real-time test execution with parallel testing capabilities across 50+ devices simultaneously.",
        True
    ],
    [
        "TC-005",
        "Security Testing Enhancement",
        "Automated Security Scan Integration",
        "Integrating advanced security testing capabilities into our platform to address growing cybersecurity concerns. Target customers are regulated industries (finance, healthcare, government) requiring automated compliance testing. Current gap in market for combined functional and security testing solutions.",
        "Partnership with leading security scanning vendors (Checkmarx, Snyk, Veracode). Automated OWASP Top 10 vulnerability detection. Built-in compliance reporting for SOC2, HIPAA, PCI-DSS standards. Real-time security alerts integrated with Slack and PagerDuty for immediate remediation.",
        False
    ]
]

# Add test data
for test_case in test_cases:
    ws.append(test_case)

# Adjust column widths
ws.column_dimensions['A'].width = 15
ws.column_dimensions['B'].width = 35
ws.column_dimensions['C'].width = 40
ws.column_dimensions['D'].width = 80
ws.column_dimensions['E'].width = 80
ws.column_dimensions['F'].width = 12

# Enable text wrapping for long text columns
for row in ws.iter_rows(min_row=2, max_row=ws.max_row):
    for cell in row:
        cell.alignment = Alignment(wrap_text=True, vertical="top")

# Save workbook
wb.save("C:/TestClaudeFile/test_data.xlsx")
print("✅ Excel file created successfully: C:/TestClaudeFile/test_data.xlsx")
print(f"📊 Added {len(test_cases)} test cases")
