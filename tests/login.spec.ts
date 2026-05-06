import {test, expect} from "@playwright/test";
import { LoginAndLogout } from "../src/page_classes/Login";
import { NorthNavigation } from "../src/page_classes/NorthNavigation";
import { Eenv, EGWapps } from "../src/constants/appConstants";

const loginAndLogout = new LoginAndLogout();
const northNavigation = new NorthNavigation();

test('Login test to PolicyCenter', async({page}) => {
    const title = await loginAndLogout.loginToXCenter(page, Eenv.DEV, EGWapps.PolicyCenter);
    expect(title).toEqual('[DEV mode - 10.2.4.2029] Guidewire PolicyCenter');
    const accountNumberInSummary = await northNavigation.searchAccount(page, '3231153839');
    expect(accountNumberInSummary).toBe('3231153839');
    
    loginAndLogout.logOutXCenter(page);
});

test('Login test to BillingCenter', async({page}) => {
    const title = await loginAndLogout.loginToXCenter(page, Eenv.DEV, EGWapps.BillingCenter);
    expect(title).toEqual('[DEV mode - 10.2.4.1756] Guidewire BillingCenter');

    loginAndLogout.logOutXCenter(page);
});

test('Login test to ClaimCenter', async({page}) => {
    const title = await loginAndLogout.loginToXCenter(page, Eenv.DEV, EGWapps.ClaimCenter);
    expect(title).toEqual('[DEV mode - 10.2.4.1792] Guidewire ClaimCenter');

    loginAndLogout.logOutXCenter(page);
});

test('Login test to ContactManager', async({page}) => {
    const title = await loginAndLogout.loginToXCenter(page, Eenv.DEV, EGWapps.ContactManager);
    expect(title).toEqual('[DEV mode - 10.2.4.1722] Guidewire ContactManager');

    loginAndLogout.logOutXCenter(page);
});

const accountNumbers = [
    '3231153839',
    '2769949055',
    '3265653666',
    '1934102580',
    '0735803268',
    '7947582228',
    '2589865332',
    '2478898565',
    '5214487899'
];

for(const accountNumber of accountNumbers){

    test(`Login test to PolicyCenter ${accountNumber}`, async({page}) => {
        const title = await loginAndLogout.loginToXCenter(page, Eenv.DEV, EGWapps.PolicyCenter);
        expect(title).toEqual('[DEV mode - 10.2.4.2029] Guidewire PolicyCenter');
        const accountNumberInSummary = await northNavigation.searchAccount(page, accountNumber);
        expect(accountNumberInSummary).toBe(accountNumber);
    
        loginAndLogout.logOutXCenter(page);
    });
}