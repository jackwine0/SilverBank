import {Configuration, PlaidEnvironment} from 'plaid';
import { Configuration, PlaidApi } from 'plaid';


const Configuration = new Configuration ({
    basePath:PlaidEnvironment.Sandbox,
    baseOptions: {
        headers: {
            'PLAID-CLIENT-ID': process.env.VITE_PLAID_CLIENT_ID,
            'PLAID-SECRET': process.env.VITE_PLAID_SECRET,
            'Plaid-Version': '2020-09-14',
        },
    },
})

export const plaidClient = new PlaidApi(Configuration);
export const plaidEnv = PlaidEnvironment.Sandbox; // Change to Production when ready    
