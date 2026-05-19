"""
SIMPLE RUNNER FOR DYNAMIC TESTS
================================
Just run this file to execute dynamic tests!

Usage:
    python run_dynamic_test.py
"""

import subprocess
import sys
import os

def check_dependencies():
    """Check if required packages are installed"""
    print("\n" + "="*70)
    print("🔍 CHECKING DEPENDENCIES...")
    print("="*70 + "\n")
    
    required_packages = {
        'playwright': 'playwright',
        'dotenv': 'python-dotenv',
        'openpyxl': 'openpyxl'
    }
    
    missing = []
    
    for module, package in required_packages.items():
        try:
            __import__(module)
            print(f"✅ {package} - Installed")
        except ImportError:
            print(f"❌ {package} - Not installed")
            missing.append(package)
    
    if missing:
        print(f"\n⚠️  Missing packages: {', '.join(missing)}")
        print("\n📥 Installing missing packages...")
        subprocess.check_call([sys.executable, "-m", "pip", "install"] + missing)
        print("\n✅ All packages installed!")
    else:
        print("\n✅ All dependencies are installed!")
    
    return True


def check_test_data():
    """Check if test data Excel file exists"""
    print("\n" + "="*70)
    print("📊 CHECKING TEST DATA...")
    print("="*70 + "\n")
    
    excel_path = "C:/TestClaudeFile/test_data.xlsx"
    
    if not os.path.exists(excel_path):
        print("❌ Test data file not found!")
        print("📝 Creating test_data.xlsx...")
        
        # Run the create_test_data.py script
        subprocess.check_call([sys.executable, "C:/TestClaudeFile/create_test_data.py"])
        print("✅ Test data file created!")
    else:
        print(f"✅ Test data file exists: {excel_path}")
    
    return True


def check_env_file():
    """Check if .env file exists and has credentials"""
    print("\n" + "="*70)
    print("🔐 CHECKING CREDENTIALS...")
    print("="*70 + "\n")
    
    env_path = "C:/TestClaudeFile/.env"
    
    if not os.path.exists(env_path):
        print("❌ .env file not found!")
        return False
    
    # Read .env file
    with open(env_path, 'r') as f:
        content = f.read()
    
    if 'TEST_EMAIL=' in content and 'TEST_PASSWORD=' in content:
        print("✅ Credentials found in .env file")
        
        # Extract email (just to show user)
        for line in content.split('\n'):
            if line.startswith('TEST_EMAIL='):
                email = line.split('=')[1].strip()
                print(f"📧 Test User Email: {email}")
                break
        
        return True
    else:
        print("❌ Credentials not configured in .env file!")
        print("\n⚠️  Please edit .env file and add:")
        print("TEST_EMAIL=your-email@example.com")
        print("TEST_PASSWORD=your-password")
        return False


def show_menu():
    """Show interactive menu"""
    print("\n" + "="*70)
    print("🚀 DYNAMIC TEST RUNNER - SELECT OPTION")
    print("="*70 + "\n")
    
    print("1. Run with DEFAULT settings (TEST user, UAT, first test case)")
    print("2. Run SPECIFIC test case")
    print("3. Run ALL test cases")
    print("4. Run with DIFFERENT user (USER2)")
    print("5. Exit")
    
    choice = input("\n👉 Enter your choice (1-5): ").strip()
    return choice


def run_test(option):
    """Run the dynamic test based on selected option"""
    
    if option == "1":
        print("\n" + "="*70)
        print("🎯 RUNNING DEFAULT TEST (TEST user, UAT, TC-001)")
        print("="*70 + "\n")
        
        # Import and run with default settings
        from comms_ai_test_dynamic import run_comms_ai_test_dynamic
        run_comms_ai_test_dynamic()
    
    elif option == "2":
        print("\n📊 Available Test Cases:")
        print("0 - TC-001: New Product Launch")
        print("1 - TC-002: Marketing Campaign")
        print("2 - TC-003: Customer Onboarding")
        print("3 - TC-004: Mobile App Testing")
        
        index = input("\n👉 Enter test case number (0-3): ").strip()
        
        try:
            index = int(index)
            print(f"\n🎯 RUNNING TEST CASE #{index}")
            
            from comms_ai_test_dynamic import run_comms_ai_test_dynamic
            run_comms_ai_test_dynamic(test_case_index=index)
        except ValueError:
            print("❌ Invalid input!")
    
    elif option == "3":
        print("\n" + "="*70)
        print("🎯 RUNNING ALL TEST CASES")
        print("="*70 + "\n")
        
        from comms_ai_test_dynamic import run_all_test_cases
        run_all_test_cases()
    
    elif option == "4":
        print("\n" + "="*70)
        print("🎯 RUNNING WITH USER2")
        print("="*70 + "\n")
        
        from comms_ai_test_dynamic import run_comms_ai_test_dynamic
        run_comms_ai_test_dynamic(user_key="USER2")
    
    elif option == "5":
        print("\n👋 Goodbye!")
        sys.exit(0)
    
    else:
        print("❌ Invalid choice!")


def main():
    """Main function"""
    print("\n" + "="*70)
    print("🚀 COMMS.AI DYNAMIC TEST AUTOMATION")
    print("="*70)
    
    # Step 1: Check dependencies
    if not check_dependencies():
        return
    
    # Step 2: Check test data
    if not check_test_data():
        return
    
    # Step 3: Check credentials
    if not check_env_file():
        print("\n❌ Cannot proceed without credentials!")
        print("\n📝 TO FIX:")
        print("1. Open: C:\\TestClaudeFile\\.env")
        print("2. Add your credentials:")
        print("   TEST_EMAIL=your-email@example.com")
        print("   TEST_PASSWORD=your-password")
        print("3. Save and run this script again")
        return
    
    # Step 4: Show menu and run
    while True:
        choice = show_menu()
        run_test(choice)
        
        # Ask if user wants to run another test
        again = input("\n\n🔄 Run another test? (y/n): ").strip().lower()
        if again != 'y':
            print("\n👋 Goodbye!")
            break


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n👋 Test interrupted by user. Goodbye!")
        sys.exit(0)
    except Exception as e:
        print(f"\n❌ Error: {e}")
        print("\nPress Enter to exit...")
        input()
