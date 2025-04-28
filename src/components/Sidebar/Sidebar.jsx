import React from "react";
import { FiHome, FiDollarSign, FiCreditCard, FiSettings, FiSend, FiMenu, FiX } from "react-icons/fi";
import { useLocation } from "react-router-dom";
import "./Sidebar.css";
import { useNavigate } from "react-router-dom";
import SidebarFooter from "./SidebarFooter";
import { Tooltip } from "react-tooltip";

const Sidebar = ({ userName, userEmail, isOpen, isMobile, toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {isMobile && !isOpen && (
        <button 
          className="sidebar-hamburger" 
          onClick={toggleSidebar}
          aria-label="Open menu"
        >
          <FiMenu size={24} />
        </button>
      )}

      <div
        className={`sidebar ${isOpen ? "open" : "closed"} ${isMobile ? "mobile" : ""}`}
        aria-hidden={!isOpen}
      >
        {isMobile && isOpen && (
          <button 
            className="sidebar-close" 
            onClick={toggleSidebar}
            aria-label="Close menu"
          >
            <FiX size={24} />
          </button>
        )}

        <div className="sidebar-header">
          <img
            src="https://res.cloudinary.com/duicyr28v/image/upload/v1745851191/Bank_app_icon_iq4kjv.jpg"
            alt="SilverBank Logo"
            width="48"
            height="48"
          />
          {isOpen && <span className="sidebar-brand">SilverBank</span>}
        </div>

        <div className="sidebar-content">
          <nav className="sidebar-nav" aria-label="Main navigation">
            <ul>
              {[ 
                { path: "/dashboard", icon: <FiHome />, label: "Dashboard" },
                { path: "/transactions", icon: <FiDollarSign />, label: "Transactions" },
                { path: "/accounts", icon: <FiCreditCard />, label: "Accounts" },
                { path: "/settings", icon: <FiSettings />, label: "Settings" },
                { path: "/transfer", icon: <FiSend />, label: "Transfer" }
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    className={isActive(item.path) ? "active" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                      if (isMobile) toggleSidebar();
                    }}
                    aria-current={isActive(item.path) ? "page" : undefined}
                  >
                    <span className="sidebar-icon">{item.icon}</span>
                    {isOpen && <span>{item.label}</span>}
                  </a>
                  {!isOpen && (
                    <Tooltip 
                      anchorSelect={`[href="${item.path}"]`} 
                      content={item.label}
                      place="right"
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <SidebarFooter 
            userName={userName} 
            userEmail={userEmail} 
            isOpen={isOpen} 
          />
        </div>
      </div>
    </>
  );
};

export default Sidebar;