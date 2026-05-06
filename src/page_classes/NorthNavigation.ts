import { Page } from "@playwright/test";

export class NorthNavigation{
    async searchAccount(page: Page, accountNumber: string): Promise<string>{
        await page.locator('//*[@id="TabBar-AccountTab"]/div[3]').click();
        await page.locator('//*[@id="TabBar-AccountTab-AccountTab_AccountNumberSearchItem"]/div/input').fill(accountNumber);
        await page.locator('//*[@id="TabBar-AccountTab-AccountTab_AccountNumberSearchItem_Button"]').click();

        let accountNumberInSummary = "";
        try{
            accountNumberInSummary = await page.locator('//*[@id="AccountFile_Summary-AccountSummaryDashboard-AccountDetailsDetailViewTile-AccountDetailsDetailViewTile_DV-AccountNumber"]/div/div').innerText();
            console.log("Account Number in Account Summary", accountNumberInSummary);
        }catch(Error){
            console.log(`${accountNumber} does not exist`);
        }
        
        return accountNumberInSummary;
    }

}