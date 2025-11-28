const userBankData = {
    userId: "mockUserId123",
    email: "user@example.com",
    banks: [
      {
        bankId: "bank_001",
        name: "Mock Bank of America",
        logo: "https://logo.clearbit.com/bankofamerica.com",
        accounts: [
          {
            accountId: "acc_001",
            name: "Primary Checking",
            type: "checking",
            subtype: "individual",
            mask: "1234",
            balance: {
              available: 3200.75,
              current: 3500.00,
              iso_currency_code: "USD",
            },
          },
          {
            accountId: "acc_002",
            name: "Savings Account",
            type: "savings",
            subtype: "individual",
            mask: "5678",
            balance: {
              available: 10500.00,
              current: 10500.00,
              iso_currency_code: "USD",
            },
          },
        ],
      },
      {
        bankId: "bank_002",
        name: "Mock Chase Bank",
        logo: "https://logo.clearbit.com/chase.com",
        accounts: [
          {
            accountId: "acc_003",
            name: "Business Checking",
            type: "checking",
            subtype: "business",
            mask: "8910",
            balance: {
              available: 5000.00,
              current: 5050.00,
              iso_currency_code: "USD",
            },
          },
        ],
      },
      {
        bankId: "bank_003",
        name: "Mock Wells Fargo",
        logo: "https://logo.clearbit.com/wellsfargo.com",
        accounts: [
          {
            accountId: "acc_004",
            name: "Joint Savings",
            type: "savings",
            subtype: "joint",
            mask: "2244",
            balance: {
              available: 8800.00,
              current: 8800.00,
              iso_currency_code: "USD",
            },
          },
        ],
      },
      {
        bankId: "bank_004",
        name: "Mock Citibank",
        logo: "https://logo.clearbit.com/citibank.com",
        accounts: [
          {
            accountId: "acc_005",
            name: "Everyday Checking",
            type: "checking",
            subtype: "individual",
            mask: "4455",
            balance: {
              available: 1300.75,
              current: 1320.00,
              iso_currency_code: "USD",
            },
          },
        ],
      },
      {
        bankId: "bank_005",
        name: "Mock Capital One",
        logo: "https://logo.clearbit.com/capitalone.com",
        accounts: [
          {
            accountId: "acc_006",
            name: "High-Yield Savings",
            type: "savings",
            subtype: "individual",
            mask: "6677",
            balance: {
              available: 22000.00,
              current: 22000.00,
              iso_currency_code: "USD",
            },
          },
        ],
      },
    ],
    transactions: [
      // Bank of America
      { transactionId: "tx_001", accountId: "acc_001", name: "Spotify", amount: 9.99, date: "2025-05-01", category: ["Entertainment", "Streaming Services"] },
      { transactionId: "tx_002", accountId: "acc_001", name: "Grocery Store", amount: 58.23, date: "2025-05-03", category: ["Food", "Groceries"] },
      { transactionId: "tx_003", accountId: "acc_002", name: "Interest Payment", amount: 3.50, date: "2025-05-01", category: ["Banking", "Interest"] },
  
      // Chase Bank
      { transactionId: "tx_004", accountId: "acc_003", name: "Business Software", amount: 120.00, date: "2025-05-04", category: ["Business", "Software"] },
      { transactionId: "tx_005", accountId: "acc_003", name: "Client Payment", amount: 2000.00, date: "2025-05-05", category: ["Income", "Business"] },
  
      // Wells Fargo
      { transactionId: "tx_006", accountId: "acc_004", name: "Transfer In", amount: 1000.00, date: "2025-05-06", category: ["Transfer", "Deposit"] },
      { transactionId: "tx_007", accountId: "acc_004", name: "Electric Bill", amount: 110.50, date: "2025-05-07", category: ["Utilities", "Electric"] },
  
      // Citibank
      { transactionId: "tx_008", accountId: "acc_005", name: "Coffee Shop", amount: 7.45, date: "2025-05-07", category: ["Food", "Coffee"] },
      { transactionId: "tx_009", accountId: "acc_005", name: "ATM Withdrawal", amount: 100.00, date: "2025-05-08", category: ["Cash", "ATM"] },
  
      // Capital One
      { transactionId: "tx_010", accountId: "acc_006", name: "Savings Interest", amount: 25.00, date: "2025-05-01", category: ["Banking", "Interest"] },
      { transactionId: "tx_011", accountId: "acc_006", name: "Transfer Out", amount: 500.00, date: "2025-05-09", category: ["Transfer", "Withdrawal"] },
    ],
  };
  
  export default userBankData;
  