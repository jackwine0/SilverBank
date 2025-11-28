const functions = require("firebase-functions");
const { Configuration, PlaidApi, PlaidEnvironments } = require("plaid");

// Load config from environment variables (set them later in Firebase)
const config = new Configuration({
  basePath: PlaidEnvironments.sandbox,
  baseOptions: {
    headers: {
      "PLAID-CLIENT-ID": process.env.PLAID_CLIENT_ID,
      "PLAID-SECRET": process.env.PLAID_SECRET,
      "Plaid-Version": "2020-09-14",
    },
  },
});

const plaidClient = new PlaidApi(config);

// 🔁 Exchange public_token for access_token
exports.exchangePublicToken = functions.https.onRequest(async (req, res) => {
  const publicToken = req.body.public_token;

  try {
    const tokenResponse = await plaidClient.itemPublicTokenExchange({
      public_token: publicToken,
    });

    const accessToken = tokenResponse.data.access_token;
    const itemId = tokenResponse.data.item_id;

    return res.status(200).json({ accessToken, itemId });
  } catch (error) {
    console.error("Plaid error:", error);
    return res.status(500).json({ error: error.message });
  }
});
