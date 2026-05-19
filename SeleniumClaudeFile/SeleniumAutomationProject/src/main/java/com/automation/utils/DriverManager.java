package com.automation.utils;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.firefox.FirefoxOptions;
import org.openqa.selenium.edge.EdgeDriver;
import org.openqa.selenium.edge.EdgeOptions;
import io.github.bonigarcia.wdm.WebDriverManager;

/**
 * DriverManager - Thread-safe WebDriver factory
 * Supports: Chrome, Firefox, Edge
 * Usage: DriverManager.getDriver("chrome");
 */
public class DriverManager {

    private static final ThreadLocal<WebDriver> driver = new ThreadLocal<>();

    /**
     * Initialize and return a WebDriver for the given browser.
     * Calling again without quitting returns the same instance.
     */
    public static WebDriver getDriver(String browser) {
        if (driver.get() != null) {
            return driver.get();
        }

        switch (browser.toLowerCase().trim()) {

            case "chrome":
                WebDriverManager.chromedriver().setup();
                ChromeOptions chromeOpts = new ChromeOptions();
                chromeOpts.addArguments("--start-maximized");
                chromeOpts.addArguments("--disable-notifications");
                chromeOpts.addArguments("--disable-popup-blocking");
                driver.set(new ChromeDriver(chromeOpts));
                break;

            case "firefox":
                WebDriverManager.firefoxdriver().setup();
                FirefoxOptions ffOpts = new FirefoxOptions();
                ffOpts.addArguments("--start-maximized");
                driver.set(new FirefoxDriver(ffOpts));
                break;

            case "edge":
                WebDriverManager.edgedriver().setup();
                EdgeOptions edgeOpts = new EdgeOptions();
                edgeOpts.addArguments("--start-maximized");
                edgeOpts.addArguments("--disable-notifications");
                driver.set(new EdgeDriver(edgeOpts));
                break;

            default:
                throw new IllegalArgumentException("Unsupported browser: " + browser
                        + " | Supported: chrome, firefox, edge");
        }

        System.out.println("[DriverManager] " + browser.toUpperCase() + " browser launched.");
        return driver.get();
    }

    /** Returns current driver (null if not initialized) */
    public static WebDriver getDriver() {
        return driver.get();
    }

    /** Quits browser and clears ThreadLocal */
    public static void quitDriver() {
        WebDriver d = driver.get();
        if (d != null) {
            try {
                d.quit();
                System.out.println("[DriverManager] Browser closed.");
            } catch (Exception e) {
                System.out.println("[DriverManager] Error closing browser: " + e.getMessage());
            } finally {
                driver.remove();
            }
        }
    }
}
