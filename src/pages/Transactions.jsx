// pages/Transactions.jsx
import React from 'react';

const Transactions = () => {
  // Sample transaction data
  const transactions = [
    { id: 1, date: '2023-05-15', description: 'Grocery Store', amount: -85.20, category: 'Food' },
    { id: 2, date: '2023-05-14', description: 'Paycheck', amount: 2500.00, category: 'Income' },
    { id: 3, date: '2023-05-12', description: 'Electric Bill', amount: -120.75, category: 'Utilities' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Transaction History</h1>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-left">Description</th>
              <th className="py-3 px-4 text-left">Category</th>
              <th className="py-3 px-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-4">{transaction.date}</td>
                <td className="py-3 px-4">{transaction.description}</td>
                <td className="py-3 px-4">{transaction.category}</td>
                <td className={`py-3 px-4 text-right ${
                  transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.amount >= 0 ? '+' : ''}
                  ${Math.abs(transaction.amount).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;