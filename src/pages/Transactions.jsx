import React from 'react';
import userBankData from '../mock/userBankData'; // Adjust the import path as needed

const Transactions = () => {
  // Group transactions by account
  const transactionsByAccount = {};
  userBankData.transactions.forEach(transaction => {
    const accountId = transaction.accountId;
    if (!transactionsByAccount[accountId]) {
      transactionsByAccount[accountId] = [];
    }
    transactionsByAccount[accountId].push(transaction);
  });

  // Find account details
  const getAccountDetails = (accountId) => {
    for (const bank of userBankData.banks) {
      const account = bank.accounts.find(acc => acc.accountId === accountId);
      if (account) {
        return {
          accountName: account.name,
          bankName: bank.name,
          bankLogo: bank.logo,
          accountMask: account.mask
        };
      }
    }
    return {
      accountName: 'Unknown Account',
      bankName: 'Unknown Bank',
      bankLogo: '',
      accountMask: ''
    };
  };

  // Format date to be more readable
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Format amount as currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="transactions-container">
      <h2>Recent Transactions</h2>
      
      {Object.entries(transactionsByAccount).map(([accountId, transactions]) => {
        const { accountName, bankName, bankLogo, accountMask } = getAccountDetails(accountId);
        
        return (
          <div key={accountId} className="account-transactions">
            <div className="account-header">
              <img src={bankLogo} alt={bankName} className="bank-logo" />
              <div>
                <h3>{accountName} ••••{accountMask}</h3>
                <p className="bank-name">{bankName}</p>
              </div>
            </div>
            
            <ul className="transaction-list">
              {transactions.map(transaction => (
                <li key={transaction.transactionId} className="transaction-item">
                  <div className="transaction-info">
                    <div className="transaction-name">{transaction.name}</div>
                    <div className="transaction-date">{formatDate(transaction.date)}</div>
                    <div className="transaction-category">
                      {transaction.category.join(' • ')}
                    </div>
                  </div>
                  <div className={`transaction-amount ${transaction.amount < 0 ? 'negative' : 'positive'}`}>
                    {formatCurrency(transaction.amount)}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      
      <style jsx>{`
        .transactions-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
          font-family: Arial, sans-serif;
        }
        
        h2 {
          color: #333;
          margin-bottom: 30px;
        }
        
        .account-transactions {
          margin-bottom: 30px;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 15px;
          background-color: #fff;
        }
        
        .account-header {
          display: flex;
          align-items: center;
          margin-bottom: 15px;
          padding-bottom: 15px;
          border-bottom: 1px solid #f0f0f0;
        }
        
        .bank-logo {
          width: 40px;
          height: 40px;
          margin-right: 15px;
          border-radius: 50%;
          object-fit: contain;
        }
        
        .bank-name {
          color: #666;
          font-size: 0.9em;
          margin-top: 2px;
        }
        
        .transaction-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .transaction-item {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid #f5f5f5;
        }
        
        .transaction-item:last-child {
          border-bottom: none;
        }
        
        .transaction-info {
          flex: 1;
        }
        
        .transaction-name {
          font-weight: 500;
          margin-bottom: 4px;
        }
        
        .transaction-date {
          font-size: 0.8em;
          color: #666;
          margin-bottom: 4px;
        }
        
        .transaction-category {
          font-size: 0.8em;
          color: #888;
        }
        
        .transaction-amount {
          font-weight: 500;
        }
        
        .transaction-amount.positive {
          color: #2ecc71;
        }
        
        .transaction-amount.negative {
          color: #e74c3c;
        }
      `}</style>
    </div>
  );
};

export default Transactions;