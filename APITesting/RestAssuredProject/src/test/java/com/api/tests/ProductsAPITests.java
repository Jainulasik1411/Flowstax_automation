package com.api.tests;

import com.api.utils.Endpoints;
import io.restassured.RestAssured;
import io.restassured.response.Response;
import org.testng.Assert;
import org.testng.annotations.*;

import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;

/**
 * Products API Tests — Flipkart-style product listing, search, categories, CRUD
 * API: dummyjson.com/products
 */
public class ProductsAPITests {

    @BeforeClass
    public void setup() {
        RestAssured.baseURI = Endpoints.BASE_URL;
        System.out.println("========== Products API Tests Started ==========");
    }

    // ─── GET ALL PRODUCTS ────────────────────────────────────────────

    @Test(priority = 1, description = "GET - List all products (default pagination)")
    public void testGetAllProducts() {
        System.out.println("\nTest 1: GET /products");

        given().log().uri()
        .when()
            .get(Endpoints.PRODUCTS)
        .then().log().status()
            .statusCode(200)
            .body("products",       notNullValue())
            .body("products.size()", greaterThan(0))
            .body("total",          greaterThan(0))
            .body("skip",           equalTo(0))
            .body("limit",          notNullValue())
            // every product must have these fields
            .body("products[0].id",          notNullValue())
            .body("products[0].title",       notNullValue())
            .body("products[0].price",       notNullValue())
            .body("products[0].category",    notNullValue())
            .body("products[0].brand",       notNullValue())
            .body("products[0].rating",      notNullValue())
            .body("products[0].stock",       notNullValue())
            .body("products[0].thumbnail",   notNullValue());

        System.out.println("✓ Get all products passed");
    }

    // ─── PAGINATION ──────────────────────────────────────────────────

    @Test(priority = 2, description = "GET - Products with custom limit & skip (pagination)")
    public void testGetProductsWithPagination() {
        System.out.println("\nTest 2: GET /products?limit=5&skip=10");

        given().log().uri()
            .queryParam("limit", 5)
            .queryParam("skip", 10)
        .when()
            .get(Endpoints.PRODUCTS)
        .then().log().status()
            .statusCode(200)
            .body("products.size()", equalTo(5))
            .body("skip",           equalTo(10))
            .body("limit",          equalTo(5));

        System.out.println("✓ Pagination passed");
    }

    // ─── GET SINGLE PRODUCT ──────────────────────────────────────────

    @Test(priority = 3, description = "GET - Single product by ID")
    public void testGetSingleProduct() {
        System.out.println("\nTest 3: GET /products/1");

        given().log().uri()
        .when()
            .get(Endpoints.PRODUCT_BY_ID.replace("{id}", "1"))
        .then().log().body()
            .statusCode(200)
            .body("id",                   equalTo(1))
            .body("title",                notNullValue())
            .body("description",          notNullValue())
            .body("price",                greaterThan(0.0))
            .body("discountPercentage",   notNullValue())
            .body("rating",               notNullValue())
            .body("stock",                notNullValue())
            .body("brand",                notNullValue())
            .body("category",             notNullValue())
            .body("thumbnail",            notNullValue())
            .body("images",               notNullValue())
            .body("reviews",              notNullValue())
            .body("availabilityStatus",   notNullValue())
            .body("shippingInformation",  notNullValue())
            .body("returnPolicy",         notNullValue());

        System.out.println("✓ Get single product passed");
    }

    // ─── PRODUCT NOT FOUND ───────────────────────────────────────────

    @Test(priority = 4, description = "GET - Product not found (negative test)")
    public void testGetProductNotFound() {
        System.out.println("\nTest 4: GET /products/99999");

        given()
        .when()
            .get(Endpoints.PRODUCT_BY_ID.replace("{id}", "99999"))
        .then().log().status()
            .statusCode(404);

        System.out.println("✓ Product not found test passed");
    }

    // ─── SEARCH ──────────────────────────────────────────────────────

    @Test(priority = 5, description = "GET - Search products by keyword")
    public void testSearchProducts() {
        System.out.println("\nTest 5: GET /products/search?q=laptop");

        given().log().uri()
            .queryParam("q", "laptop")
        .when()
            .get(Endpoints.PRODUCT_SEARCH)
        .then().log().status()
            .statusCode(200)
            .body("products",        notNullValue())
            .body("products.size()", greaterThan(0))
            .body("total",           greaterThan(0));

        System.out.println("✓ Search products passed");
    }

    @Test(priority = 6, description = "GET - Search products with no results")
    public void testSearchProductsNoResult() {
        System.out.println("\nTest 6: GET /products/search?q=xyznonexistent");

        given().log().uri()
            .queryParam("q", "xyznonexistent")
        .when()
            .get(Endpoints.PRODUCT_SEARCH)
        .then().log().body()
            .statusCode(200)
            .body("products.size()", equalTo(0))
            .body("total",           equalTo(0));

        System.out.println("✓ Search no-result test passed");
    }

    // ─── CATEGORIES ──────────────────────────────────────────────────

    @Test(priority = 7, description = "GET - List all product categories")
    public void testGetAllCategories() {
        System.out.println("\nTest 7: GET /products/categories");

        given().log().uri()
        .when()
            .get(Endpoints.PRODUCT_CATEGORIES)
        .then().log().status()
            .statusCode(200)
            .body("size()",          greaterThan(0))
            .body("[0].slug",        notNullValue())
            .body("[0].name",        notNullValue())
            .body("[0].url",         notNullValue());

        System.out.println("✓ Get categories passed");
    }

    @Test(priority = 8, description = "GET - Products filtered by category 'laptops'")
    public void testGetProductsByCategory() {
        System.out.println("\nTest 8: GET /products/category/laptops");

        given().log().uri()
        .when()
            .get(Endpoints.PRODUCT_BY_CATEGORY.replace("{category}", "laptops"))
        .then().log().status()
            .statusCode(200)
            .body("products",        notNullValue())
            .body("products.size()", greaterThan(0))
            .body("total",           greaterThan(0))
            // every returned product must belong to "laptops"
            .body("products.category", everyItem(equalTo("laptops")));

        System.out.println("✓ Get products by category passed");
    }

    @Test(priority = 9, description = "GET - Products by category 'smartphones'")
    public void testGetSmartphones() {
        System.out.println("\nTest 9: GET /products/category/smartphones");

        given().log().uri()
        .when()
            .get(Endpoints.PRODUCT_BY_CATEGORY.replace("{category}", "smartphones"))
        .then().log().status()
            .statusCode(200)
            .body("products.size()", greaterThan(0))
            .body("products.category", everyItem(equalTo("smartphones")));

        System.out.println("✓ Get smartphones passed");
    }

    // ─── ADD PRODUCT (POST) ──────────────────────────────────────────

    @Test(priority = 10, description = "POST - Add a new product")
    public void testAddProduct() {
        System.out.println("\nTest 10: POST /products/add");

        String body = "{"
                + "\"title\":              \"Samsung Galaxy S24 Ultra\","
                + "\"description\":        \"Flagship Samsung phone with S Pen.\","
                + "\"price\":              1299.99,"
                + "\"discountPercentage\": 5.0,"
                + "\"rating\":             4.8,"
                + "\"stock\":              150,"
                + "\"brand\":              \"Samsung\","
                + "\"category\":           \"smartphones\","
                + "\"thumbnail\":          \"https://dummyjson.com/img/products/thumbnail.webp\","
                + "\"images\":             [\"https://dummyjson.com/img/products/1.webp\"]"
                + "}";

        Response res = given()
            .header("Content-Type", "application/json")
            .body(body).log().all()
        .when()
            .post(Endpoints.ADD_PRODUCT)
        .then().log().all()
            .statusCode(201)
            .body("id",       notNullValue())
            .body("title",    equalTo("Samsung Galaxy S24 Ultra"))
            .body("price",    equalTo(1299.99f))
            .body("brand",    equalTo("Samsung"))
            .body("category", equalTo("smartphones"))
        .extract().response();

        int newId = res.jsonPath().getInt("id");
        System.out.println("✓ Product added — ID: " + newId);
    }

    // ─── UPDATE PRODUCT (PUT) ────────────────────────────────────────

    @Test(priority = 11, description = "PUT - Update product (full)")
    public void testUpdateProductPUT() {
        System.out.println("\nTest 11: PUT /products/1");

        String body = "{"
                + "\"title\":              \"Updated Product Title\","
                + "\"description\":        \"Updated description.\","
                + "\"price\":              999.99,"
                + "\"discountPercentage\": 10.0,"
                + "\"rating\":             4.5,"
                + "\"stock\":              50,"
                + "\"brand\":              \"TestBrand\","
                + "\"category\":           \"laptops\""
                + "}";

        given()
            .header("Content-Type", "application/json")
            .body(body)
        .when()
            .put(Endpoints.PRODUCT_BY_ID.replace("{id}", "1"))
        .then().log().body()
            .statusCode(200)
            .body("title", equalTo("Updated Product Title"))
            .body("price", equalTo(999.99f))
            .body("brand", equalTo("TestBrand"));

        System.out.println("✓ PUT update passed");
    }

    // ─── UPDATE PRODUCT (PATCH) ──────────────────────────────────────

    @Test(priority = 12, description = "PATCH - Partial update product (price only)")
    public void testUpdateProductPATCH() {
        System.out.println("\nTest 12: PATCH /products/1");

        String body = "{\"price\": 1499.99}";

        given()
            .header("Content-Type", "application/json")
            .body(body)
        .when()
            .patch(Endpoints.PRODUCT_BY_ID.replace("{id}", "1"))
        .then().log().body()
            .statusCode(200)
            .body("price", equalTo(1499.99f));

        System.out.println("✓ PATCH update passed");
    }

    // ─── DELETE PRODUCT ──────────────────────────────────────────────

    @Test(priority = 13, description = "DELETE - Delete product")
    public void testDeleteProduct() {
        System.out.println("\nTest 13: DELETE /products/1");

        given()
        .when()
            .delete(Endpoints.PRODUCT_BY_ID.replace("{id}", "1"))
        .then().log().body()
            .statusCode(200)
            .body("isDeleted", equalTo(true))
            .body("deletedOn", notNullValue());

        System.out.println("✓ Delete product passed");
    }

    // ─── RESPONSE TIME ───────────────────────────────────────────────

    @Test(priority = 14, description = "GET - Response time under 5 seconds")
    public void testResponseTime() {
        System.out.println("\nTest 14: Response time check");

        given()
        .when()
            .get(Endpoints.PRODUCTS)
        .then()
            .time(lessThan(5000L));

        System.out.println("✓ Response time passed");
    }

    @AfterClass
    public void tearDown() {
        System.out.println("\n========== Products API Tests Completed ==========");
    }
}
