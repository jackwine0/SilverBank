import React from 'react';
import './BankCard.css';

const BankCard = ({
  bankName,
  userName,
  accountNumber,
  balance,
  expireDate,
  cardType = 'visa', // 'visa' or 'mastercard'
  logo = 'https://res.cloudinary.com/duicyr28v/image/upload/v1745483310/Vector_call_ouxwo5.png'
}) => {
  const formattedBalance = typeof balance === 'number' ? balance.toFixed(1) : '0.0';
  
  const formatAccountNumber = (num) => {
    if (!num) return '•••• •••• •••• ••••';
    const str = num.toString().replace(/\s/g, '');
    return str.match(/.{1,4}/g).join(' ');
  };

  const cardLogo = cardType === 'mastercard'
    ? 'https://res.cloudinary.com/duicyr28v/image/upload/v1745483310/Payment_method_icon_mc_ccmkfq.png'
    : 'https://res.cloudinary.com/duicyr28v/image/upload/v1745483310/Payment_method_icon_visa_qvhvsw.png';

  return (
    <div className="bank-card">
      <div className="bank-card-header">
        <div className="bank-name">{bankName}</div>
        <img className="bank-logo" src={logo} alt="Bank logo" />
      </div>

      <div className="bank-card-body">
        <div className="card-details">
          <div className="user-expiry">
            <span>{userName.toUpperCase()}</span>
            <span className="expiry">{expireDate}</span>
          </div>
          <div className="account-number">{formatAccountNumber(accountNumber)}</div>
        </div>
        <img className="card-type-logo" src={cardLogo} alt={cardType} />
      </div>
    </div>
  );
};

export default BankCard;
