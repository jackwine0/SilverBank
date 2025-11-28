import React from "react";
import CountUp from "react-countup";
import DoughnutChart from "../DoughnutChart";
import "./TotalBalance.css";
import userBankData from "../../mock/userBankData"; // adjust path as needed

const TotalBalance = ({ accounts = [], totalBalance = null, totalBanks = null }) => {
  // If no accounts passed as prop, flatten the mock data's bank accounts
  const displayAccounts = accounts.length
    ? accounts
    : userBankData.banks.flatMap((bank) =>
        bank.accounts.map((account) => ({
          name: `${bank.name} ••••${account.mask}`,
          balance: account.balance.current,
        }))
      );

  const displayTotalBanks = totalBanks || userBankData.banks.length;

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
            {displayTotalBanks} Bank Account{displayTotalBanks !== 1 ? "s" : ""}
          </h2>
          <p>
            Connected across {displayAccounts.length} account{displayAccounts.length !== 1 ? "s" : ""}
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
