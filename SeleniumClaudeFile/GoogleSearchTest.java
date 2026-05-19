package com.selenium.test;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import io.github.bonigarcia.wdm.WebDriverManager;

public class GoogleSearchTest {
    
    public static void main(String[] args) {
        // Setup ChromeDriver
        WebDriverManager.chromedriver().setup();
        
        // Configure Chrome options
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--start-maximized");
        
        // Initialize WebDriver
        WebDriver driver = new ChromeDriver(options);
        
        try {
            // Open Google
            System.out.println("Opening Google...");
            driver.get("https://www.google.com");
            
            // Wait a moment for page to load
            Thread.sleep(2000);
            
            // Find search box and type "Al hamdulilah"
            System.out.println("Searching for 'Al hamdulilah'...");
            driver.findElement(By.name("q")).sendKeys("Al hamdulilah");
            
            // Press Enter to search
            driver.findElement(By.name("q")).sendKeys(Keys.ENTER);
            
            // Wait to see results
            Thread.sleep(3000);
            
            System.out.println("Search completed!");
            System.out.println("Page title: " + driver.getTitle());
            
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            // Close browser after 5 seconds
            try {
                Thread.sleep(5000);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
            driver.quit();
            System.out.println("Browser closed.");
        }
    }
}
