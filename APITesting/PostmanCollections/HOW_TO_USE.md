# POSTMAN - How to Import and Use

## Step-by-Step Guide

### 1. **Open Postman**
   - Launch Postman application on your computer
   - If you don't have it: Download from https://www.postman.com/downloads/

### 2. **Import Collection**
   - Click "Import" button (top left)
   - Click "Choose Files"
   - Navigate to: `C:\TestClaudeFile\APITesting\PostmanCollections\`
   - Select: `ReqRes_API_Complete_Collection.json`
   - Click "Open"
   - Click "Import"

### 3. **View Collection**
   - Look in left sidebar under "Collections"
   - You'll see "ReqRes API Testing Collection"
   - Expand it to see folders:
     - User Management (7 requests)
     - Authentication (4 requests)
     - Resources (2 requests)
     - Delayed Response (1 request)

### 4. **Run Individual Request**
   - Click on any request (e.g., "Get All Users")
   - Click blue "Send" button
   - View response in bottom panel
   - Check "Test Results" tab for validations

### 5. **Run Entire Collection**
   - Click "..." menu next to collection name
   - Select "Run collection"
   - Click "Run ReqRes API Testing Collection"
   - Watch all tests execute automatically
   - View summary: Passed/Failed tests

### 6. **What Each Folder Contains**

#### **User Management:**
- Get All Users - List users with pagination
- Get Single User - Get user by ID
- Get User Not Found - Negative test (404)
- Create New User - POST request
- Update User (PUT) - Complete update
- Update User (PATCH) - Partial update
- Delete User - DELETE request

#### **Authentication:**
- Register Successful - Valid registration
- Register Unsuccessful - Missing password
- Login Successful - Valid login
- Login Unsuccessful - Missing password

#### **Resources:**
- List Resources - Get all resources
- Single Resource - Get resource by ID

### 7. **Environment Variable**
   - Collection includes: `{{base_url}}` = https://reqres.in
   - No need to change anything
   - All requests work out of the box

### 8. **View Test Scripts**
   - Click on any request
   - Click "Tests" tab
   - See JavaScript test code
   - These run automatically after each request

### 9. **Expected Results**
   - ✅ Green checkmarks = Tests passed
   - ❌ Red X = Tests failed
   - All tests should pass on first run

## Quick Test Commands

### **Single Request:**
1. Click request
2. Click "Send"
3. View response

### **All Requests:**
1. Right-click collection
2. "Run collection"
3. View results

## Troubleshooting

**If import fails:**
- Make sure file path is correct
- File should be `.json` format
- Re-download if corrupted

**If requests fail:**
- Check internet connection
- API might be temporarily down
- Try again after a few minutes

## What You'll Learn

- ✅ How to send GET requests
- ✅ How to send POST requests with body
- ✅ How to update data (PUT/PATCH)
- ✅ How to delete resources
- ✅ How to validate responses
- ✅ How to handle authentication
- ✅ How to test negative scenarios
- ✅ How to check response time

**Now you're ready to use Postman!** 🚀
