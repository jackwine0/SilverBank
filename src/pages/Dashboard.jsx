import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Header from '../components/Header/Header';
import TotalBalance from '../components/TotalBalance/TotalBalance';
import RightSidebar from '../components/RightSidebar/RightSidebar';
import TransactionList from './Transactions';
import './Dashboard.css';

const Dashboard = () => {
  // Get all user data from parent layout
  const { userData } = useOutletContext();
  const { fullData } = userData;
  
  // Extract needed data with defaults
  const {
    firstName = '',
    lastName = '',
    banks = [],
    transactions = []
  } = fullData;

  const fullName = `${firstName} ${lastName}`.trim() || userData.name;
  const email = userData.email || '';
  const totalBalance = banks.reduce((acc, bank) => acc + (Number(bank.balance) || 0), 0);
  const recentTransactions = transactions?.slice(0, 5) || [];

  return (
    <div className="dashboard-container">
      <div className="main-content">
        <Header
          type="user"
          user={fullName}
          subtitle="Manage your account and transactions"
        />
        
        <TotalBalance
          accounts={banks}
          totalBalance={totalBalance}
          totalBanks={banks.length}
        />
        
        {recentTransactions.length > 0 ? (
          <div className="recent-transactions">
            <h2>Recent Transactions</h2>
            <TransactionList transactions={recentTransactions} />
          </div>
        ) : (
          <div className="no-transactions">
            <p>No recent transactions to display.</p>
          </div>
        )}
      </div>
      
      <RightSidebar
        user={fullName}
        mail={email}
        banks={banks}
      />
    </div>
  );
};

export default Dashboard;