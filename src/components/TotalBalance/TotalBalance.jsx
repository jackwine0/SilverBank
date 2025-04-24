import React from "react";
import CountUp from "react-countup";
import DoughnutChart from "../DoughnutChart";
import mockData from "../../mockData"; // Default import
import "./TotalBalance.css"; // Import the CSS

const TotalBalance = ({ 
  accounts = [], 
  totalBalance = null, 
  totalBanks = null 
}) => {
  // Use mock data from the imported mockData
  const displayAccounts = accounts.length ? accounts : mockData.banks.map(bank => ({
    name: bank.name,
    balance: bank.balance,
  }));

  const displayTotalBanks = totalBanks || displayAccounts.length;
  const displayTotalBalance = totalBalance || 
    displayAccounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="total-balance-container">
      <div className="chart-container">
        <DoughnutChart accounts={displayAccounts} />
      </div>

      <div className="text-content">
        <div className="bank-count">
          <h2>
            {displayTotalBanks} Bank Account{displayTotalBanks !== 1 ? 's' : ''}
          </h2>
          <p>
            Connected across {displayAccounts.length} institution{displayAccounts.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="balance-info">
          <p className="balance-label">Total Current Balance</p>
          <p className="balance-amount">
            <CountUp
              end={displayTotalBalance}
              decimals={2}
              duration={1.5}
              prefix="$"
              separator=","
            />
          </p>
        </div>
      </div>
    </div>
  );
};

export default TotalBalance;
