package com.api.tests;

import com.api.utils.Endpoints;
import io.restassured.RestAssured;
import io.restassured.response.Response;
import org.testng.Assert;
import org.testng.annotations.*;

import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;

/**
 * Carts API Tests — Flipkart-style: add to cart, view cart, update qty, delete
 * API: dummyjson.com/carts
 */
public class CartsAPITests {

    private int createdCartId;

    @BeforeClass
    public void setup() {
        RestAssured.baseURI = Endpoints.BASE_URL;
        System.out.println("========== Carts API Tests Started ==========");
    }

    // ─── GET ALL CARTS ───────────────────────────────────────────────

    @Test(priority = 1, description = "GET - List all carts")
    public void testGetAllCarts() {
        System.out.println("\nTest 1: GET /carts");

        given().log().uri()
        .when()
            .get(Endpoints.CARTS)
        .then().log().status()
            .statusCode(200)
            .body("carts",        notNullValue())
            .body("carts.size()", greaterThan(0))
            .body("total",        greaterThan(0));

        System.out.println("✓ Get all carts passed");
    }

    // ─── GET SINGLE CART ─────────────────────────────────────────────

    @Test(priority = 2, description = "GET - Single cart by ID")
    public void testGetSingleCart() {
        System.out.println("\nTest 2: GET /carts/1");

        given().log().uri()
        .when()
            .get(Endpoints.CART_BY_ID.replace("{id}", "1"))
        .then().log().body()
            .statusCode(200)
            .body("id",              equalTo(1))
            .body("products",        notNullValue())
            .body("products.size()", greaterThan(0))
            .body("total",           greaterThan(0.0))
            .body("userId",         notNullValue())
            .body("totalProducts",   greaterThan(0))
            .body("totalQuantity",   greaterThan(0))
            // each product in cart has these
            .body("products[0].id",                 notNullValue())
            .body("products[0].title",              notNullValue())
            .body("products[0].price",              greaterThan(0.0))
            .body("products[0].quantity",           greaterThan(0))
            .body("products[0].total",              greaterThan(0.0))
            .body("products[0].discountPercentage", notNullValue())
            .body("products[0].discountedTotal",    notNullValue())
            .body("products[0].thumbnail",          notNullValue());

        System.out.println("✓ Get single cart passed");
    }

    // ─── CART NOT FOUND ──────────────────────────────────────────────

    @Test(priority = 3, description = "GET - Cart not found (negative)")
    public void testGetCartNotFound() {
        System.out.println("\nTest 3: GET /carts/99999");

        given()
        .when()
            .get(Endpoints.CART_BY_ID.replace("{id}", "99999"))
        .then().log().status()
            .statusCode(404);

        System.out.println("✓ Cart not found test passed");
    }

    // ─── GET CART BY USER ────────────────────────────────────────────

    @Test(priority = 4, description = "GET - Carts for a specific user")
    public void testGetCartByUser() {
        System.out.println("\nTest 4: GET /carts/user/5");

        given().log().uri()
        .when()
            .get(Endpoints.CART_BY_USER.replace("{userId}", "5"))
        .then().log().body()
            .statusCode(200)
            .body("carts", notNullValue());

        System.out.println("✓ Get carts by user passed");
    }

    // ─── ADD TO CART (POST) ──────────────────────────────────────────

    @Test(priority = 5, description = "POST - Add products to cart (like Flipkart Add to Cart)")
    public void testAddToCart() {
        System.out.println("\nTest 5: POST /carts/add");

        // Adding 2 products — exactly like clicking 'Add to Cart' on Flipkart
        String body = "{"
                + "\"userId\": 1,"
                + "\"products\": ["
                +   "{\"id\": 1,  \"quantity\": 2},"
                +   "{\"id\": 78, \"quantity\": 1}"   // laptop
                + "]"
                + "}";

        Response res = given()
            .header("Content-Type", "application/json")
            .body(body).log().all()
        .when()
            .post(Endpoints.ADD_TO_CART)
        .then().log().all()
            .statusCode(200)
            .body("id",              notNullValue())
            .body("products",        notNullValue())
            .body("products.size()", equalTo(2))
            .body("userId",         equalTo(1))
            .body("total",           greaterThan(0.0))
            .body("totalProducts",   equalTo(2))
            .body("totalQuantity",   equalTo(3))   // qty 2 + qty 1
        .extract().response();

        createdCartId = res.jsonPath().getInt("id");
        System.out.println("✓ Add to cart passed — Cart ID: " + createdCartId);
    }

    // ─── ADD SINGLE PRODUCT TO CART ──────────────────────────────────

    @Test(priority = 6, description = "POST - Add single product to cart")
    public void testAddSingleProductToCart() {
        System.out.println("\nTest 6: POST /carts/add (single product)");

        String body = "{"
                + "\"userId\": 2,"
                + "\"products\": ["
                +   "{\"id\": 10, \"quantity\": 1}"
                + "]"
                + "}";

        given()
            .header("Content-Type", "application/json")
            .body(body)
        .when()
            .post(Endpoints.ADD_TO_CART)
        .then().log().body()
            .statusCode(200)
            .body("userId",         equalTo(2))
            .body("products.size()", equalTo(1))
            .body("totalQuantity",   equalTo(1));

        System.out.println("✓ Single product add to cart passed");
    }

    // ─── UPDATE CART (PUT) ───────────────────────────────────────────

    @Test(priority = 7, description = "PUT - Update cart (change quantities)")
    public void testUpdateCart() {
        System.out.println("\nTest 7: PUT /carts/1");

        // Updating cart 1 — changing product quantities (like Flipkart cart qty update)
        String body = "{"
                + "\"products\": ["
                +   "{\"id\": 168, \"quantity\": 5},"
                +   "{\"id\": 78,  \"quantity\": 3}"
                + "]"
                + "}";

        given()
            .header("Content-Type", "application/json")
            .body(body)
        .when()
            .put(Endpoints.UPDATE_CART.replace("{id}", "1"))
        .then().log().body()
            .statusCode(200)
            .body("id",              equalTo(1))
            .body("products",        notNullValue())
            .body("total",           greaterThan(0.0))
            .body("totalProducts",   greaterThan(0))
            .body("totalQuantity",   greaterThan(0));

        System.out.println("✓ Update cart passed");
    }

    // ─── UPDATE CART (PATCH) ─────────────────────────────────────────

    @Test(priority = 8, description = "PATCH - Partial update cart (single product qty)")
    public void testPatchCart() {
        System.out.println("\nTest 8: PATCH /carts/2");

        String body = "{"
                + "\"products\": ["
                +   "{\"id\": 1, \"quantity\": 10}"
                + "]"
                + "}";

        given()
            .header("Content-Type", "application/json")
            .body(body)
        .when()
            .patch(Endpoints.UPDATE_CART.replace("{id}", "2"))
        .then().log().body()
            .statusCode(200)
            .body("id", equalTo(2));

        System.out.println("✓ Patch cart passed");
    }

    // ─── DELETE CART ──────────────────────────────────────────────────

    @Test(priority = 9, description = "DELETE - Remove cart (like clearing Flipkart cart)")
    public void testDeleteCart() {
        System.out.println("\nTest 9: DELETE /carts/1");

        given()
        .when()
            .delete(Endpoints.DELETE_CART.replace("{id}", "1"))
        .then().log().body()
            .statusCode(200)
            .body("isDeleted", equalTo(true))
            .body("deletedOn", notNullValue());

        System.out.println("✓ Delete cart passed");
    }

    // ─── DISCOUNT / TOTAL VALIDATION ─────────────────────────────────

    @Test(priority = 10, description = "GET - Verify cart discount & total calculation")
    public void testCartDiscountCalculation() {
        System.out.println("\nTest 10: Verify discount math in cart");

        Response res = given()
        .when()
            .get(Endpoints.CART_BY_ID.replace("{id}", "2"))
        .then().log().body()
            .statusCode(200)
            .body("total",           greaterThan(0.0))
            .body("discountedTotal", greaterThan(0.0))
        .extract().response();

        float total           = res.jsonPath().getFloat("total");
        float discountedTotal = res.jsonPath().getFloat("discountedTotal");

        // discountedTotal must always be <= total
        Assert.assertTrue(discountedTotal <= total,
                "discountedTotal (" + discountedTotal + ") should be <= total (" + total + ")");

        System.out.println("✓ Discount calculation valid — total: " + total + ", discounted: " + discountedTotal);
    }

    @AfterClass
    public void tearDown() {
        System.out.println("\n========== Carts API Tests Completed ==========");
    }
}
