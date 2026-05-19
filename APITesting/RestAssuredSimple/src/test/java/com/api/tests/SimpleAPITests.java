package com.api.tests;

import io.restassured.RestAssured;
import io.restassured.response.Response;
import org.testng.Assert;
import org.testng.annotations.*;

import static io.restassured.RestAssured.*;

/**
 * SIMPLE API Tests - Easy to understand and run!
 * API: JSONPlaceholder (Free, No blocking)
 */
public class SimpleAPITests {
    
    @BeforeClass
    public void setup() {
        RestAssured.baseURI = "https://jsonplaceholder.typicode.com";
        System.out.println("\n========================================");
        System.out.println("   API TESTING STARTED");
        System.out.println("   API: JSONPlaceholder");
        System.out.println("========================================\n");
    }
    
    @Test(priority = 1, description = "Get all users")
    public void test01_GetAllUsers() {
        System.out.println("TEST 1: Get All Users");
        System.out.println("-------------------");
        
        Response response = get("/users");
        
        System.out.println("Status Code: " + response.getStatusCode());
        System.out.println("Response Time: " + response.getTime() + " ms");
        System.out.println("Total Users: " + response.jsonPath().getList("$").size());
        
        Assert.assertEquals(response.getStatusCode(), 200);
        Assert.assertTrue(response.getTime() < 3000);
        
        System.out.println("✓ TEST PASSED!\n");
    }
    
    @Test(priority = 2, description = "Get single user by ID")
    public void test02_GetSingleUser() {
        System.out.println("TEST 2: Get Single User (ID=1)");
        System.out.println("-----------------------------");
        
        Response response = get("/users/1");
        
        System.out.println("Status Code: " + response.getStatusCode());
        System.out.println("User Name: " + response.jsonPath().getString("name"));
        System.out.println("User Email: " + response.jsonPath().getString("email"));
        System.out.println("User City: " + response.jsonPath().getString("address.city"));
        
        Assert.assertEquals(response.getStatusCode(), 200);
        Assert.assertNotNull(response.jsonPath().getString("name"));
        
        System.out.println("✓ TEST PASSED!\n");
    }
    
    @Test(priority = 3, description = "Get all posts")
    public void test03_GetAllPosts() {
        System.out.println("TEST 3: Get All Posts");
        System.out.println("-------------------");
        
        Response response = get("/posts");
        
        int totalPosts = response.jsonPath().getList("$").size();
        
        System.out.println("Status Code: " + response.getStatusCode());
        System.out.println("Total Posts: " + totalPosts);
        System.out.println("First Post Title: " + response.jsonPath().getString("[0].title"));
        
        Assert.assertEquals(response.getStatusCode(), 200);
        Assert.assertTrue(totalPosts > 0);
        
        System.out.println("✓ TEST PASSED!\n");
    }
    
    @Test(priority = 4, description = "Create new post")
    public void test04_CreateNewPost() {
        System.out.println("TEST 4: Create New Post");
        System.out.println("---------------------");
        
        String requestBody = "{\n" +
                "  \"title\": \"My Test Post\",\n" +
                "  \"body\": \"This is a test post created by API automation\",\n" +
                "  \"userId\": 1\n" +
                "}";
        
        Response response = given()
                .header("Content-Type", "application/json")
                .body(requestBody)
            .when()
                .post("/posts");
        
        System.out.println("Status Code: " + response.getStatusCode());
        System.out.println("Created Post ID: " + response.jsonPath().getString("id"));
        System.out.println("Post Title: " + response.jsonPath().getString("title"));
        
        Assert.assertEquals(response.getStatusCode(), 201);
        Assert.assertNotNull(response.jsonPath().getString("id"));
        
        System.out.println("✓ TEST PASSED!\n");
    }
    
    @Test(priority = 5, description = "Update post")
    public void test05_UpdatePost() {
        System.out.println("TEST 5: Update Post (ID=1)");
        System.out.println("------------------------");
        
        String requestBody = "{\n" +
                "  \"id\": 1,\n" +
                "  \"title\": \"Updated Title\",\n" +
                "  \"body\": \"Updated body content\",\n" +
                "  \"userId\": 1\n" +
                "}";
        
        Response response = given()
                .header("Content-Type", "application/json")
                .body(requestBody)
            .when()
                .put("/posts/1");
        
        System.out.println("Status Code: " + response.getStatusCode());
        System.out.println("Updated Title: " + response.jsonPath().getString("title"));
        
        Assert.assertEquals(response.getStatusCode(), 200);
        Assert.assertEquals(response.jsonPath().getString("title"), "Updated Title");
        
        System.out.println("✓ TEST PASSED!\n");
    }
    
    @Test(priority = 6, description = "Delete post")
    public void test06_DeletePost() {
        System.out.println("TEST 6: Delete Post (ID=1)");
        System.out.println("------------------------");
        
        Response response = delete("/posts/1");
        
        System.out.println("Status Code: " + response.getStatusCode());
        
        Assert.assertEquals(response.getStatusCode(), 200);
        
        System.out.println("✓ TEST PASSED!\n");
    }
    
    @Test(priority = 7, description = "Get comments for a post")
    public void test07_GetComments() {
        System.out.println("TEST 7: Get Comments for Post ID=1");
        System.out.println("----------------------------------");
        
        Response response = get("/posts/1/comments");
        
        int totalComments = response.jsonPath().getList("$").size();
        
        System.out.println("Status Code: " + response.getStatusCode());
        System.out.println("Total Comments: " + totalComments);
        System.out.println("First Comment Email: " + response.jsonPath().getString("[0].email"));
        
        Assert.assertEquals(response.getStatusCode(), 200);
        Assert.assertTrue(totalComments > 0);
        
        System.out.println("✓ TEST PASSED!\n");
    }
    
    @Test(priority = 8, description = "Negative Test - Invalid endpoint")
    public void test08_InvalidEndpoint() {
        System.out.println("TEST 8: Invalid Endpoint (Negative Test)");
        System.out.println("---------------------------------------");
        
        Response response = get("/invalid-endpoint");
        
        System.out.println("Status Code: " + response.getStatusCode());
        
        Assert.assertEquals(response.getStatusCode(), 404);
        
        System.out.println("✓ TEST PASSED! (404 as expected)\n");
    }
    
    @Test(priority = 9, description = "Response time validation")
    public void test09_ResponseTime() {
        System.out.println("TEST 9: Response Time Check");
        System.out.println("-------------------------");
        
        Response response = get("/users");
        
        long responseTime = response.getTime();
        
        System.out.println("Response Time: " + responseTime + " ms");
        
        Assert.assertTrue(responseTime < 3000, "Response time should be less than 3 seconds");
        
        System.out.println("✓ TEST PASSED!\n");
    }
    
    @Test(priority = 10, description = "Verify JSON response structure")
    public void test10_VerifyJSONStructure() {
        System.out.println("TEST 10: Verify JSON Structure");
        System.out.println("-----------------------------");
        
        Response response = get("/users/1");
        
        boolean hasId = response.jsonPath().get("id") != null;
        boolean hasName = response.jsonPath().get("name") != null;
        boolean hasEmail = response.jsonPath().get("email") != null;
        boolean hasAddress = response.jsonPath().get("address") != null;
        
        System.out.println("Has ID: " + hasId);
        System.out.println("Has Name: " + hasName);
        System.out.println("Has Email: " + hasEmail);
        System.out.println("Has Address: " + hasAddress);
        
        Assert.assertTrue(hasId && hasName && hasEmail && hasAddress);
        
        System.out.println("✓ TEST PASSED!\n");
    }
    
    @AfterClass
    public void tearDown() {
        System.out.println("========================================");
        System.out.println("   ALL TESTS COMPLETED!");
        System.out.println("========================================\n");
    }
}
