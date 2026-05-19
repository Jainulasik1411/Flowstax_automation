# API Testing Project

## 📦 Contains TWO Projects:

### 1. **Postman Collection** (Manual Testing)
### 2. **Rest Assured Project** (Automation Testing)

---

## 📁 Project Structure

```
APITesting/
├── PostmanCollections/
│   └── ReqRes_API_Complete_Collection.json
└── RestAssuredProject/
    ├── src/test/java/com/api/
    │   ├── tests/
    │   │   ├── UserAPITests.java
    │   │   └── AuthenticationTests.java
    │   └── utils/
    │       └── Endpoints.java
    ├── pom.xml
    └── testng.xml
```

---

## 🎯 1. POSTMAN COLLECTION

### **What's Included:**
✅ 15+ API test cases
✅ User Management (CRUD operations)
✅ Authentication (Login/Register)
✅ Resources endpoints
✅ Negative test scenarios
✅ Automated test scripts
✅ Environment variables

### **How to Use:**

1. **Open Postman**
2. **Import Collection:**
   - Click "Import" button
   - Select file: `PostmanCollections/ReqRes_API_Complete_Collection.json`
3. **Run Tests:**
   - Click "Run Collection"
   - See results immediately

### **API Endpoints Covered:**
- ✅ GET /api/users (List all users)
- ✅ GET /api/users/{id} (Single user)
- ✅ POST /api/users (Create user)
- ✅ PUT /api/users/{id} (Update user)
- ✅ PATCH /api/users/{id} (Partial update)
- ✅ DELETE /api/users/{id} (Delete user)
- ✅ POST /api/register (Register)
- ✅ POST /api/login (Login)
- ✅ GET /api/unknown (Resources)

### **Test Scripts Include:**
- Status code validation
- Response body validation
- Response time checks
- Header validation
- Data type validation
- Negative scenarios

---

## 🤖 2. REST ASSURED PROJECT

### **What's Included:**
✅ Complete Maven project
✅ TestNG framework
✅ 13 automated test cases
✅ Page Object Model pattern
✅ Parallel execution support
✅ Detailed logging

### **Technologies:**
- **Rest Assured 5.4.0** - API automation
- **TestNG 7.8.0** - Testing framework
- **Hamcrest** - Assertions
- **Maven** - Build tool

### **Setup Instructions:**

#### **Option 1: Eclipse**
1. Open Eclipse
2. File → Import → Maven → Existing Maven Projects
3. Browse to: `APITesting/RestAssuredProject`
4. Click Finish

#### **Option 2: IntelliJ IDEA**
1. File → Open
2. Select: `APITesting/RestAssuredProject`
3. Import as Maven project

#### **Option 3: Command Line**
```bash
cd APITesting/RestAssuredProject
mvn clean install
mvn test
```

### **How to Run Tests:**

**Run All Tests:**
```bash
mvn test
```

**Run Specific Test Class:**
```bash
mvn test -Dtest=UserAPITests
mvn test -Dtest=AuthenticationTests
```

**Run from Eclipse/IntelliJ:**
- Right-click on `testng.xml` → Run As → TestNG Suite

### **Test Cases:**

**UserAPITests.java (8 tests):**
1. ✅ Get list of users
2. ✅ Get single user by ID
3. ✅ Get user not found (negative)
4. ✅ Create new user
5. ✅ Update user (PUT)
6. ✅ Partial update (PATCH)
7. ✅ Delete user
8. ✅ Response time validation

**AuthenticationTests.java (5 tests):**
1. ✅ Successful registration
2. ✅ Failed registration (negative)
3. ✅ Successful login
4. ✅ Failed login (negative)
5. ✅ Header validation

---

## 📊 Expected Results

### **Postman:**
- All requests return expected status codes
- Test scripts show pass/fail status
- Environment variables saved automatically

### **Rest Assured:**
```
[INFO] Tests run: 13, Failures: 0, Errors: 0, Skipped: 0
[INFO] BUILD SUCCESS
```

---

## 🎓 Key Differences

| Feature | Postman | Rest Assured |
|---------|---------|--------------|
| **Type** | Manual/GUI | Automated/Code |
| **Best For** | Quick testing, Exploration | CI/CD, Regression |
| **Learning Curve** | Easy | Medium |
| **Maintenance** | Click & update | Code changes |
| **Reports** | Built-in | TestNG reports |
| **CI/CD** | Newman CLI | Maven/Jenkins |

---

## 🚀 Quick Start Commands

### **Postman:**
```
1. Import JSON file
2. Click "Send" on any request
3. View response & test results
```

### **Rest Assured:**
```bash
cd RestAssuredProject
mvn clean test
```

---

## 📝 Notes

- **API Used:** ReqRes.in (Free test API)
- **No API Key Required**
- **Base URL:** https://reqres.in
- **Both projects test the same endpoints**
- **Compare manual vs automation approach**

---

## ✅ What You Get

1. **15+ Postman test requests** with automated validations
2. **13 Rest Assured test cases** with full automation
3. **Complete Maven project structure**
4. **TestNG integration** for better reporting
5. **Reusable endpoints** utility class
6. **Parallel execution** support
7. **Response validation** examples
8. **Negative testing** scenarios
9. **Performance testing** examples

---

## 🎯 Learning Objectives

**After using these:**
- ✅ Understand API testing concepts
- ✅ Know when to use manual vs automation
- ✅ Write Rest Assured tests
- ✅ Use Postman for quick testing
- ✅ Validate API responses
- ✅ Handle authentication
- ✅ Test CRUD operations
- ✅ Implement negative scenarios

---

## 📞 Support

Both projects are ready to run!
- Postman: Just import and start testing
- Rest Assured: Import to Eclipse/IntelliJ and run

**Happy API Testing!** 🚀
