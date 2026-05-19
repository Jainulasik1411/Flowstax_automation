package com.automation.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

/**
 * Google Search Page - Page Object Model
 */
public class GoogleSearchPage {
    
    private WebDriver driver;
    private WebDriverWait wait;
    
    // Locators
    private By searchBox = By.name("q");
    private By searchButton = By.name("btnK");
    
    // Constructor
    public GoogleSearchPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }
    
    /**
     * Open Google homepage
     */
    public void openGoogle() {
        driver.get("https://www.google.com");
    }
    
    /**
     * Enter search query
     */
    public void enterSearchQuery(String query) {
        WebElement searchElement = wait.until(ExpectedConditions.visibilityOfElementLocated(searchBox));
        searchElement.clear();
        searchElement.sendKeys(query);
    }
    
    /**
     * Click search button
     */
    public void clickSearch() {
        driver.findElement(searchBox).sendKeys(Keys.ENTER);
    }
    
    /**
     * Perform complete search
     */
    public void search(String query) {
        enterSearchQuery(query);
        clickSearch();
    }
    
    /**
     * Get page title
     */
    public String getPageTitle() {
        return driver.getTitle();
    }
    
    /**
     * Wait for results to load
     */
    public void waitForResults() {
        wait.until(ExpectedConditions.titleContains("Google Search"));
    }
}
