// src/mockData.js

// mockUser: Contains user details and their linked financial data
export const mockUser = { 
    id: "usr_987654321",
    fullName: "Silver Surfer",
    email: "silver.surfer@cosmicmail.com",
    profilePicture: "https://res.cloudinary.com/example/image/upload/v1234567890/silver-surfer-avatar.jpg",
    banks: [
      {
        id: "bank_nova",
        name: "Nova Galactic Bank",
        accountNumber: "7890123456789012",
        balance: 125000.50,
        currency: "USD"
      },
      {
        id: "bank_cosmos",
        name: "Cosmos Interstellar Bank",
        accountNumber: "6543219876543210",
        balance: 25000.75,
        currency: "EUR"
      },
      {
        id: "bank_terra",
        name: "Terra Universal Bank",
        accountNumber: "1122334455667788",
        balance: 78000.00,
        currency: "NGN"
      },
      // More banks...
    ],
    creditCards: [
      {
        id: "cc_quantum_platinum",
        issuer: "Quantum Financial",
        cardNumber: "4556123456789012",
        last4: "9012",
        expiration: "09/2027",
        status: "active",
        spendingLimit: 100000.00,
        balance: 12500.50,
        bankId: "bank_quantum"
      },
      {
        id: "cc_cosmic_gold",
        issuer: "Cosmic Financial",
        cardNumber: "5210123456789012",
        last4: "9012",
        expiration: "05/2028",
        status: "active",
        spendingLimit: 150000.00,
        balance: 8500.00,
        bankId: "bank_cosmos"
      },
      {
        id: "cc_orbit_silver",
        issuer: "Orbit Finance",
        cardNumber: "6011123456789012",
        last4: "9012",
        expiration: "11/2029",
        status: "active",
        spendingLimit: 75000.00,
        balance: 20000.00,
        bankId: "bank_terra"
      },
      // More credit cards...
    ],
    transactions: [
      {
        id: "txn_cos001",
        description: "Zenn-La Energy Refill",
        amount: -1250.75,
        date: "2025-04-22T09:15:00Z",
        bankId: "bank_nova"
      },
      {
        id: "txn_cos002",
        description: "Cosmic Cafe Purchase",
        amount: -500.30,
        date: "2025-04-23T12:45:00Z",
        bankId: "bank_cosmos"
      },
      {
        id: "txn_terra001",
        description: "Terra Market Grocery",
        amount: -3200.00,
        date: "2025-04-20T16:30:00Z",
        bankId: "bank_terra"
      },
      // More transactions...
    ]
};

// mockBanks: Contains the banks and their transaction records
export const mockBanks = [
  {
    id: "bank_nova",
    name: "Nova Galactic Bank",
    transactions: [
      {
        id: "txn_cos001",
        description: "Zenn-La Energy Refill",
        amount: -1250.75,
        date: "2025-04-22T09:15:00Z",
        bankId: "bank_nova"
      },
      {
        id: "txn_cos002",
        description: "Galactic Grocery Shopping",
        amount: -150.25,
        date: "2025-04-20T14:30:00Z",
        bankId: "bank_nova"
      },
      {
        id: "txn_cos003",
        description: "Cosmic Fuel Purchase",
        amount: -500.00,
        date: "2025-04-18T11:00:00Z",
        bankId: "bank_nova"
      },
      {
        id: "txn_cos004",
        description: "Intergalactic Subscription Fee",
        amount: -9.99,
        date: "2025-04-15T08:00:00Z",
        bankId: "bank_nova"
      }
    ]
  }
  // Add more banks here if needed
];

// Default export: If you want to export a larger mock data object (e.g., user data and banks together)
const mockData = {
  user: mockUser,
  banks: mockBanks
};

export default mockData;
