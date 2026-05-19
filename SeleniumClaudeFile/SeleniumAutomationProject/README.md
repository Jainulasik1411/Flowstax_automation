# Selenium Automation Project

## Project Structure
```
SeleniumAutomationProject/
├── src/
│   ├── main/java/com/automation/
│   │   ├── pages/          # Page Object Model classes
│   │   ├── utils/          # Utility classes
│   │   └── tests/          # Test classes
│   └── test/
│       ├── java/           # Test cases
│       └── resources/      # Test data
├── test-output/            # TestNG reports
├── pom.xml                 # Maven dependencies
└── testng.xml             # TestNG configuration
```

## Technologies Used
- **Selenium WebDriver 4.15.0** - Browser automation
- **TestNG 7.8.0** - Testing framework
- **WebDriverManager 5.6.2** - Automatic driver management
- **Maven** - Build tool
- **Page Object Model (POM)** - Design pattern

## Setup Instructions

### 1. Prerequisites
- Java JDK 11 or higher
- Maven 3.6+
- Chrome/Firefox/Edge browser

### 2. Install Dependencies
```bash
cd SeleniumAutomationProject
mvn clean install
```

### 3. Run Tests
```bash
# Run all tests
mvn test

# Run specific test class
mvn test -Dtest=GoogleSearchTest

# Run with TestNG XML
mvn test -DsuiteXmlFile=testng.xml
```

### 4. View Reports
After execution, check:
- **TestNG Reports**: `test-output/index.html`
- **Maven Reports**: `target/surefire-reports/`

## Package Structure

### com.automation.utils
- **DriverManager.java** - WebDriver initialization and management

### com.automation.pages
- **GoogleSearchPage.java** - Google search page object model

### com.automation.tests
- **GoogleSearchTest.java** - Test cases for Google search

## Test Cases
1. ✅ Verify Google homepage opens
2. ✅ Verify search functionality
3. ✅ Verify Islamic search (Al hamdulilah)

## Features
- ✅ Page Object Model (POM) design
- ✅ TestNG framework with annotations
- ✅ Automatic driver management
- ✅ Parallel execution support
- ✅ Detailed test reports
- ✅ Clean code structure
- ✅ Maven build automation

## Author
Created with MCP integration by Claude AI

## License
MIT License
