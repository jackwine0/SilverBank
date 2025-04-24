import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js';

ChartJS.register(ArcElement, Tooltip);

const DoughnutChart = ({ accounts }) => {
  const mockAccounts = [
    { name: "Chase", balance: 1250 },
    { name: "Bank of America", balance: 750 },
    { name: "Wells Fargo", balance: 1500 }
  ];

  const displayAccounts = accounts?.length ? accounts : mockAccounts;

  const chartData = {
    labels: displayAccounts.map(account => account.name),
    datasets: [{
      data: displayAccounts.map(account => account.balance),
      backgroundColor: [
        '#C0C0C0', // Silver (Primary)
        '#1F2A44', // Deep Navy (Accent 1)
        '#6A0DAD', // Royal Purple (Accent 2)
        '#1F2A44AA', // Navy with transparency
        '#6A0DADAA', // Purple with transparency
      ],
      borderColor: '#F7F9FA', // Soft White background as border
      borderWidth: 2,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            return `${context.label}: $${context.raw.toLocaleString()}`;
          }
        },
        bodyFont: {
          family: "'Inter', sans-serif",
          size: 9
        }
      }
    },
    cutout: '70%',
  };

  return (
    <div className="h-full w-full">
      <Doughnut 
        data={chartData} 
        options={chartOptions}
      />
    </div>
  );
};

export default DoughnutChart;