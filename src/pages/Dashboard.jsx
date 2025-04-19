// Dashboard.jsx
import React from 'react';
import Header from '../components/Header';
import TotalBalance from '../components/TotalBalance';

const Dashboard = () => {
  const loggedIn = { firstname: "John", lastname: "Doe" };

  return (
    <div>
      <Header 
        type="user"  // or "greeting" if you prefer
        user={`${loggedIn.firstname} ${loggedIn.lastname}`}
        subtitle="Manage your account and transactions"
      />


      <TotalBalance
      accounts={[]}
      TotalBalance={1000} // Example value, replace with actual data
      TotalBanks={5} // Example value, replace with actual data
      
      
      />
    </div>
  );
};

export default Dashboard;