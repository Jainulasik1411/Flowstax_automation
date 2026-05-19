package com.api.utils;

/**
 * E-Commerce API Endpoints
 * Base: https://dummyjson.com  (Flipkart-style: products, carts, auth, categories, search)
 */
public class Endpoints {

    public static final String BASE_URL = "https://dummyjson.com";

    // ── Auth ─────────────────────────────────────────
    public static final String LOGIN          = "/auth/login";
    public static final String REFRESH_TOKEN  = "/auth/refresh";

    // ── Products ─────────────────────────────────────
    public static final String PRODUCTS            = "/products";
    public static final String PRODUCT_BY_ID       = "/products/{id}";
    public static final String PRODUCT_CATEGORIES  = "/products/categories";
    public static final String PRODUCT_BY_CATEGORY = "/products/category/{category}";
    public static final String PRODUCT_SEARCH      = "/products/search";
    public static final String ADD_PRODUCT         = "/products/add";

    // ── Carts ────────────────────────────────────────
    public static final String CARTS         = "/carts";
    public static final String CART_BY_ID    = "/carts/{id}";
    public static final String CART_BY_USER  = "/carts/user/{userId}";
    public static final String ADD_TO_CART   = "/carts/add";
    public static final String UPDATE_CART   = "/carts/{id}";
    public static final String DELETE_CART   = "/carts/{id}";

    // ── Users ────────────────────────────────────────
    public static final String USERS       = "/users";
    public static final String USER_BY_ID  = "/users/{id}";
}
