package com.automation.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

/**
 * Flipkart Login Page - Page Object
 * Locators captured live from flipkart.com/account/login
 */
public class FlipkartLoginPage {

    private WebDriver driver;
    private WebDriverWait wait;

    // Locators (live from Flipkart)
    private By emailMobileInput = By.cssSelector("input[placeholder='Enter Email/Mobile number']");
    private By requestOtpButton  = By.cssSelector("button[class*='_2HONe']"); // "Request OTP"
    private By createAccountLink = By.linkText("New to Flipkart? Create an account");

    public FlipkartLoginPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(15));
    }

    /** Navigate to Flipkart login page */
    public void openLoginPage() {
        driver.get("https://www.flipkart.com/account/login?ret=/");
    }

    /** Enter email or mobile number */
    public void enterEmailOrMobile(String value) {
        WebElement input = wait.until(ExpectedConditions.visibilityOfElementLocated(emailMobileInput));
        input.clear();
        input.sendKeys(value);
    }

    /** Click Request OTP button */
    public void clickRequestOtp() {
        wait.until(ExpectedConditions.elementToBeClickable(requestOtpButton)).click();
    }

    /** Click Create Account link */
    public void clickCreateAccount() {
        wait.until(ExpectedConditions.elementToBeClickable(createAccountLink)).click();
    }

    /** Full login flow: open → enter credential → click OTP */
    public void login(String emailOrMobile) {
        openLoginPage();
        enterEmailOrMobile(emailOrMobile);
        clickRequestOtp();
    }

    /** Get current page title */
    public String getPageTitle() {
        return driver.getTitle();
    }

    /** Get current URL */
    public String getCurrentUrl() {
        return driver.getCurrentUrl();
    }
}
