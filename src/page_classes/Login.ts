import { test, expect, Page, Browser, Locator} from '@playwright/test'
import { webkit, chromium } from 'playwright'
import { EGWapps, Eenv } from '../constants/appConstants';
import { GuidewireURLs } from '../constants/guidewireURLs';

export class LoginAndLogout{

    async loginToXCenter(page: Page, env: Eenv, appName: EGWapps): Promise<string>{
 
    const guidewireURL = new GuidewireURLs();
    // Direct to URL
    try{
        await page.goto(guidewireURL.getURL(env, appName));
    }catch(Error){
        console.log(Eenv[env]+ " is not assigned")
    }
 
    const username : Locator = page.locator('[name="Login-LoginScreen-LoginDV-username"]');
    const password : Locator = page.locator('[name="Login-LoginScreen-LoginDV-password"]');
    // const loginButton : Locator = page.locator('[name="Log In"]');
 
    await username.fill("su");
    await password.fill("gw");
    await page.getByRole( 'button', { name : "Log In"}).click();
 
 
    const title = await page.title();
    console.log("Home Page Title: ", title);
    return title;

    }

    async logOutXCenter(page: Page){
        await page.close();
    }

}