package com.automation.tests;

import com.automation.utils.DriverManager;
import com.automation.pages.GoogleSearchPage;
import org.openqa.selenium.WebDriver;
import org.testng.Assert;
import org.testng.annotations.*;

/**
 * Google Search Test - TestNG Framework
 */
public class GoogleSearchTest {
    
    private WebDriver driver;
    private GoogleSearchPage googlePage;
    
    @BeforeClass
    public void setUp() {
        System.out.println("========== Test Setup ==========");
        driver = DriverManager.getDriver("chrome");
        googlePage = new GoogleSearchPage(driver);
        System.out.println("Browser launched successfully!");
    }
    
    @Test(priority = 1, description = "Verify Google homepage opens")
    public void testOpenGoogle() {
        System.out.println("Test 1: Opening Google homepage...");
        googlePage.openGoogle();
        
        String title = googlePage.getPageTitle();
        Assert.assertTrue(title.contains("Google"), "Google homepage not loaded!");
        
        System.out.println("✓ Google homepage opened successfully");
        System.out.println("Page Title: " + title);
    }
    
    @Test(priority = 2, description = "Verify search functionality")
    public void testGoogleSearch() throws InterruptedException {
        System.out.println("\nTest 2: Testing search functionality...");
        
        String searchQuery = "Flipkart";
        googlePage.search(searchQuery);
        
        Thread.sleep(3000); // Wait for results
        
        String currentUrl = driver.getCurrentUrl();
        String title = googlePage.getPageTitle();
        
        // Check if URL contains search query (more reliable than title)
        Assert.assertTrue(currentUrl.contains("search") || currentUrl.contains("Selenium"), 
                         "Search results page not loaded!");
        
        System.out.println("✓ Search completed successfully");
        System.out.println("Search Query: " + searchQuery);
        System.out.println("Current URL: " + currentUrl);
        System.out.println("Page Title: " + title);
    }
    
    @Test(priority = 3, description = "Verify Islamic search")
    public void testIslamicSearch() throws InterruptedException {
        System.out.println("\nTest 3: Testing Islamic search...");
        
        driver.get("https://www.google.com");
        Thread.sleep(1000);
        
        String searchQuery = "Al hamdulilah";
        googlePage.search(searchQuery);
        
        Thread.sleep(3000);
        
        String currentUrl = driver.getCurrentUrl();
        String title = googlePage.getPageTitle();
        
        Assert.assertTrue(currentUrl.contains("search"), "Search failed!");
        
        System.out.println("✓ Islamic search completed");
        System.out.println("Search Query: " + searchQuery);
        System.out.println("Current URL: " + currentUrl);
        System.out.println("Page Title: " + title);
    }
    
    @AfterClass
    public void tearDown() {
        System.out.println("\n========== Test Cleanup ==========");
        if (driver != null) {
            try {
                Thread.sleep(2000);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
            DriverManager.quitDriver();
            System.out.println("Browser closed successfully!");
        }
    }
}
