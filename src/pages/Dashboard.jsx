import React from 'react';
import Header from '../components/Header/Header';
import TotalBalance from '../components/TotalBalance/TotalBalance';
import RightSidebar from '../components/RightSidebar/RightSidebar';
import { mockUser } from '../mockData';
import './Dashboard.css';

const Dashboard = () => {
  const {
    fullName,
    email,
    banks: linkedBanks,
    transactions: transactionHistory = []
  } = mockUser;

  const totalBalance = linkedBanks.reduce((acc, bank) => acc + bank.balance, 0);
  const recentTransactions = transactionHistory.slice(0, 5);

  return (
    <div className="dashboard-container">
      <div className="main-content">
        <Header
          type="user"
          user={fullName} // Updated to use fullName from mockUser
          subtitle="Manage your account and transactions"
        />

        <TotalBalance
          accounts={linkedBanks} // Ensuring correct prop for accounts
          totalBalance={totalBalance} // Fixed to use camelCase for props
          totalBanks={linkedBanks.length} // Fixed to use camelCase for props
        />

       
      </div>

      <RightSidebar
        user={fullName} // Updated to use fullName from mockUser
        mail={email} // Updated to use email from mockUser
        banks={linkedBanks}
      />
    </div>
  );
};

export default Dashboard;
