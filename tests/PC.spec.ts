import { test, expect, selectors } from '@playwright/test';
 
test('Access PolicyCenter Login Page - Keep Browser Open', async ({ page }) => {
   
    
    await page.goto('https://dev.techieassociates.com/pc/PolicyCenter.do');

    await expect(page.locator('#Login-LoginScreen-4')).toBeVisible();
 
    console.log('Successfully landed on PolicyCenter Login Page');
 
    await expect(page.locator('text=Log In')).toBeVisible();
    
    await page.getByRole('separator').locator('Login-LoginScreen-4');

    console.log('Login page is ready');
 
    await page.locator("//input[@name='Login-LoginScreen-LoginDV-username']").fill('su');
 
    await page.locator("//input[@name='Login-LoginScreen-LoginDV-password']").fill('gw');
 
    await page.locator('text=Log In').click();
    
    await page.waitForTimeout(5000);
    // await page.pause();
 
});





/*
import { test } from '@playwright/test';
 
test('Open PC URL', async ({ page }) => {
 
    // Step 1: Navigate to the PolicyCenter login page
    await page.goto('https://dev.techieassociates.com/pc/PolicyCenter.do');

    await page.waitForTimeout(600000);
    await page.pause();
 
});
*/

/*
import { test } from '@playwright/test';
 
test('login PolicyCenter', async ({ page }) => {
  await page.goto('https://dev.techieassociates.com/pc/PolicyCenter.do');
 
  // Wait until inputs are visible
  await page.waitForSelector('#Login-LoginScreen-LoginDV-username_Input input');
 
  // Fill username
  await page.locator('#Login-LoginScreen-LoginDV-username_Input input').fill('su');
 
  // Fill password
  await page.locator('#Login-LoginScreen-LoginDV-password_Input input').fill('gw');
 
  // Click login button
  await page.locator('text=Log In').click();
//   await page.setViewportSize({width: 1920, height: 1080});
   await page.waitForTimeout(5000);
    await page.pause();
});
*/