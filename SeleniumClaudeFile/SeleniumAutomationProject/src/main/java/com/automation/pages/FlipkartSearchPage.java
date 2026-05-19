package com.automation.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

/**
 * Flipkart Search Page - Page Object
 * Locators captured live from flipkart.com
 */
public class FlipkartSearchPage {

    private WebDriver driver;
    private WebDriverWait wait;

    // Locators (live from Flipkart homepage)
    private By searchBox   = By.cssSelector("input[placeholder='Search for Products, Brands and More']");
    private By searchIcon  = By.cssSelector("button img[alt='Search Icon']");
    private By loginLink   = By.cssSelector("a[href*='/account/login']");
    private By cartLink    = By.cssSelector("a[href*='/viewcart']");

    public FlipkartSearchPage(WebDriver driver) {
        this.driver = driver;
        this.wait  = new WebDriverWait(driver, Duration.ofSeconds(15));
    }

    /** Open Flipkart homepage */
    public void openFlipkart() {
        driver.get("https://www.flipkart.com");
    }

    /** Type in search box */
    public void enterSearch(String query) {
        WebElement box = wait.until(ExpectedConditions.visibilityOfElementLocated(searchBox));
        box.clear();
        box.sendKeys(query);
    }

    /** Press Enter to search */
    public void pressEnterToSearch() {
        driver.findElement(searchBox).sendKeys(Keys.ENTER);
    }

    /** Full search: type + enter */
    public void search(String query) {
        enterSearch(query);
        pressEnterToSearch();
    }

    /** Click the search icon button */
    public void clickSearchIcon() {
        wait.until(ExpectedConditions.elementToBeClickable(searchIcon)).click();
    }

    /** Check if Login link is visible (not logged in) */
    public boolean isLoginVisible() {
        try {
            return wait.until(ExpectedConditions.visibilityOfElementLocated(loginLink)).isDisplayed();
        } catch (Exception e) {
            return false;
        }
    }

    /** Check if Cart link is visible */
    public boolean isCartVisible() {
        try {
            return wait.until(ExpectedConditions.visibilityOfElementLocated(cartLink)).isDisplayed();
        } catch (Exception e) {
            return false;
        }
    }

    public String getPageTitle() { return driver.getTitle(); }
    public String getCurrentUrl() { return driver.getCurrentUrl(); }
}
