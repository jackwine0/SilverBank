import React from "react";

const TotalBalance = (
  { accounts = [], TotalBalance, TotalBanks } // Destructure props
) => {
  return (
    <div className="total-balance-">
      <div className="total-balance-chart"></div>
      <div className="flex flex-col gap-6">
        <h2 className="">{TotalBanks} Bank Accounts</h2>
      </div>
      <div className="flex flex-col gap-2">
        <p>Total Current Balance</p>
      </div>
    </div>
  );
};

export default TotalBalance;
