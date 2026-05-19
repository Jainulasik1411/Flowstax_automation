package com.api.tests;

import com.api.utils.Endpoints;
import io.restassured.RestAssured;
import io.restassured.response.Response;
import org.testng.Assert;
import org.testng.annotations.*;

import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;

/**
 * Authentication Tests — login, token, refresh
 * API: dummyjson.com/auth  (same flow as Flipkart/Amazon login)
 */
public class AuthenticationTests {

    private String accessToken;
    private String refreshToken;

    @BeforeClass
    public void setup() {
        RestAssured.baseURI = Endpoints.BASE_URL;
        System.out.println("========== Authentication Tests Started ==========");
    }

    // ─── LOGIN ───────────────────────────────────────────────────────

    @Test(priority = 1, description = "POST - Login with valid credentials")
    public void testLoginSuccess() {
        System.out.println("\nTest 1: POST /auth/login (valid)");

        String body = "{"
                + "\"username\": \"emilys\","
                + "\"password\": \"emilys\""
                + "}";

        Response res = given()
            .header("Content-Type", "application/json")
            .body(body)
        .when()
            .post(Endpoints.LOGIN)
        .then().log().body()
            .statusCode(200)
            .body("accessToken",  notNullValue())
            .body("refreshToken", notNullValue())
            .body("id",           equalTo(1))
            .body("username",     equalTo("emilys"))
            .body("email",        notNullValue())
            .body("firstName",    notNullValue())
            .body("lastName",     notNullValue())
        .extract().response();

        accessToken  = res.jsonPath().getString("accessToken");
        refreshToken = res.jsonPath().getString("refreshToken");
        System.out.println("✓ Login success — token received");
    }

    @Test(priority = 2, description = "POST - Login with wrong password")
    public void testLoginWrongPassword() {
        System.out.println("\nTest 2: POST /auth/login (wrong password)");

        String body = "{"
                + "\"username\": \"emilys\","
                + "\"password\": \"wrongpassword\""
                + "}";

        given()
            .header("Content-Type", "application/json")
            .body(body)
        .when()
            .post(Endpoints.LOGIN)
        .then().log().body()
            .statusCode(400);

        System.out.println("✓ Wrong password rejected");
    }

    @Test(priority = 3, description = "POST - Login with missing username")
    public void testLoginMissingUsername() {
        System.out.println("\nTest 3: POST /auth/login (missing username)");

        String body = "{\"password\": \"emilys\"}";

        given()
            .header("Content-Type", "application/json")
            .body(body)
        .when()
            .post(Endpoints.LOGIN)
        .then().log().body()
            .statusCode(400);

        System.out.println("✓ Missing username rejected");
    }

    @Test(priority = 4, description = "POST - Login with empty body")
    public void testLoginEmptyBody() {
        System.out.println("\nTest 4: POST /auth/login (empty body)");

        given()
            .header("Content-Type", "application/json")
            .body("{}")
        .when()
            .post(Endpoints.LOGIN)
        .then().log().body()
            .statusCode(400);

        System.out.println("✓ Empty body rejected");
    }

    // ─── TOKEN VALIDATION ────────────────────────────────────────────

    @Test(priority = 5, description = "GET - Access protected endpoint with valid token",
          dependsOnMethods = {"testLoginSuccess"})
    public void testAccessWithValidToken() {
        System.out.println("\nTest 5: GET /auth/me (valid token)");

        given()
            .header("Authorization", "Bearer " + accessToken)
        .when()
            .get("/auth/me")
        .then().log().body()
            .statusCode(200)
            .body("id",       equalTo(1))
            .body("username", equalTo("emilys"));

        System.out.println("✓ Valid token accepted");
    }

    @Test(priority = 6, description = "GET - Access protected endpoint with invalid token")
    public void testAccessWithInvalidToken() {
        System.out.println("\nTest 6: GET /auth/me (invalid token)");

        given()
            .header("Authorization", "Bearer invalidtoken123")
        .when()
            .get("/auth/me")
        .then().log().body()
            .statusCode(401);

        System.out.println("✓ Invalid token rejected");
    }

    @Test(priority = 7, description = "GET - Access protected endpoint without token")
    public void testAccessWithoutToken() {
        System.out.println("\nTest 7: GET /auth/me (no token)");

        given()
        .when()
            .get("/auth/me")
        .then().log().body()
            .statusCode(401);

        System.out.println("✓ No-token request rejected");
    }

    // ─── REFRESH TOKEN ───────────────────────────────────────────────

    @Test(priority = 8, description = "POST - Refresh token with valid refreshToken",
          dependsOnMethods = {"testLoginSuccess"})
    public void testRefreshTokenSuccess() {
        System.out.println("\nTest 8: POST /auth/refresh (valid)");

        String body = "{\"refreshToken\": \"" + refreshToken + "\"}";

        given()
            .header("Content-Type", "application/json")
            .body(body)
        .when()
            .post(Endpoints.REFRESH_TOKEN)
        .then().log().body()
            .statusCode(200)
            .body("accessToken",  notNullValue())
            .body("refreshToken", notNullValue());

        System.out.println("✓ Refresh token success");
    }

    @Test(priority = 9, description = "POST - Refresh token with invalid refreshToken")
    public void testRefreshTokenInvalid() {
        System.out.println("\nTest 9: POST /auth/refresh (invalid)");

        String body = "{\"refreshToken\": \"invalidrefresh999\"}";

        given()
            .header("Content-Type", "application/json")
            .body(body)
        .when()
            .post(Endpoints.REFRESH_TOKEN)
        .then().log().body()
            .statusCode(401);

        System.out.println("✓ Invalid refresh token rejected");
    }

    @AfterClass
    public void tearDown() {
        System.out.println("\n========== Authentication Tests Completed ==========");
    }
}
