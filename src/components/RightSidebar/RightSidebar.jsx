import React from "react";
import "./RightSidebar.css";
import BankCard from "../BankCard";
import userBankData from "../../mock/userBankData"; // adjust path to your mock data

const RightSidebar = ({ user, mail, banks = [], isMobileVisible, onClose }) => {
  // Use mock data if no banks passed in
  const displayBanks = banks.length
    ? banks
    : userBankData.banks.flatMap((bank) =>
        bank.accounts.map((account) => ({
          id: `${bank.bankId}_${account.accountId}`,
          name: bank.name,
          accountNumber: `•••• ${account.mask}`,
          balance: account.balance.current,
        }))
      );

  return (
    <div className={`right-sidebar ${isMobileVisible ? "mobile-visible" : ""}`}>
      {/* Header Banner */}
      <div className="right-banner">
        <img
          src="https://res.cloudinary.com/duicyr28v/image/upload/v1745449950/Image_wrap_inner_hher48.png"
          alt="banner"
          className="banner-image"
        />
      </div>

      {/* Sidebar Content */}
      <div className="right-sidebar-content">
        {/* Profile Info */}
        <div className="right-profile-section">
          <div className="profile-pic-container">
            <img
              src="https://res.cloudinary.com/duicyr28v/image/upload/v1722881594/Minimalist_Avatar_-_Illustration_wjv4wp.jpg"
              alt="profile"
              className="profile-pic"
            />
          </div>
          <div className="profile-info">
            <h3 className="profile-name">{user || "John Doe"}</h3>
            <p className="profile-email">{mail || "user@example.com"}</p>
          </div>
        </div>

        {/* Banks */}
        <div className="right-banks-section">
          <div className="banks-header">
            <h4>My Banks</h4>
            <a href="/add-bank" className="add-bank-link">
              + Add Bank
            </a>
          </div>

          {displayBanks.length > 0 ? (
            <div className="bank-cards-wrapper">
              {displayBanks.slice(0, 3).map((bank, index) => (
                <div
                  key={bank.id || index}
                  className="bank-card-item"
                  style={{
                    position: "absolute",
                    top: `${index * 20}px`,
                    left: `${index * 20}px`,
                    zIndex: displayBanks.length - index,
                  }}
                >
                  <BankCard
                    bankName={bank.name}
                    userName={user || "John Doe"}
                    accountNumber={bank.accountNumber}
                    balance={bank.balance}
                    expireDate="12/28"
                    cardType={index % 2 === 0 ? "visa" : "mastercard"}
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="no-banks-message">No banks connected</p>
          )}
        </div>
      </div>

      {/* Close Button (Mobile) */}
      {isMobileVisible && (
        <button className="right-sidebar-close-btn" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
};

export default RightSidebar;
