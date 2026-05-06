import { EGWapps, Eenv } from "./appConstants"

export class GuidewireURLs{

    getURL(env: Eenv, app: EGWapps): string {
        switch(env){
            case Eenv.DEV: return this.dev(app);
            case Eenv.QA: return this.qa(app);
            case Eenv.UAT: return this.uat(app);
            default:
                throw new Error("Incorrect ENV")
        }
    }

    dev(appName: EGWapps): string{
        switch(appName){
            case EGWapps.PolicyCenter:
                return 'https://dev.techieassociates.com/pc/PolicyCenter.do'
            case EGWapps.BillingCenter:
                return 'https://dev.techieassociates.com/bc/BillingCenter.do'
            case EGWapps.ClaimCenter:
                return 'https://dev.techieassociates.com/cc/ClaimCenter.do'
            case EGWapps.ContactManager:
                return 'https://dev.techieassociates.com/ab/ContactManager.do'
            default:
                throw new Error("Incorrect app")
        }
        
    }

    qa(appName: EGWapps): string{
        switch(appName){
            case EGWapps.PolicyCenter:
                return 'https://qa.techieassociates.com/pc/PolicyCenter.do'
            case EGWapps.BillingCenter:
                return 'https://qa.techieassociates.com/bc/BillingCenter.do'
            case EGWapps.ClaimCenter:
                return 'https://qa.techieassociates.com/cc/ClaimCenter.do'
            case EGWapps.ContactManager:
                return 'https://qa.techieassociates.com/ab/ContactManager.do'
            default:
                throw new Error("Incorrect app")
        }
    }

    uat(appName: EGWapps): string{
        switch(appName){
            case EGWapps.PolicyCenter:
                return 'https://uat.techieassociates.com/pc/PolicyCenter.do'
            case EGWapps.BillingCenter:
                return 'https://uat.techieassociates.com/bc/BillingCenter.do'
            case EGWapps.ClaimCenter:
                return 'https://uat.techieassociates.com/cc/ClaimCenter.do'
            case EGWapps.ContactManager:
                return 'https://uat.techieassociates.com/ab/ContactManager.do'
            default:
                throw new Error("Incorrect app")
        }
    }
}