import React from "react";
import {
  FiHome,
  FiDollarSign,
  FiCreditCard,
  FiSettings,
  FiSend,
  FiMenu,
  FiX
} from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";
import { Tooltip } from "react-tooltip"; // ✅ Add this
import SidebarFooter from "./SidebarFooter";
import "./Sidebar.css";

const Sidebar = ({ userName, userEmail, isOpen, isMobile, toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: "/dashboard", icon: <FiHome />, label: "Dashboard" },
    { path: "/transactions", icon: <FiDollarSign />, label: "Transactions" },
    { path: "/accounts", icon: <FiCreditCard />, label: "Accounts" },
    { path: "/transfer", icon: <FiSend />, label: "Transfer" },
    { path: "/settings", icon: <FiSettings />, label: "Settings" }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {isMobile && !isOpen && (
        <button
          className="sidebar__hamburger"
          onClick={toggleSidebar}
          aria-label="Open navigation menu"
          aria-expanded="false"
        >
          <FiMenu size={24} />
        </button>
      )}

      <aside
        className={`sidebar ${isOpen ? "sidebar--open" : "sidebar--closed"} ${
          isMobile ? "sidebar--mobile" : ""
        }`}
        aria-hidden={isMobile && !isOpen}
      >
        {isMobile && isOpen && (
          <button
            className="sidebar__close"
            onClick={toggleSidebar}
            aria-label="Close navigation menu"
          >
            <FiX size={26} />
          </button>
        )}

        <div className="sidebar__header">
          <img
            src="https://res.cloudinary.com/duicyr28v/image/upload/v1745851191/Bank_app_icon_iq4kjv.jpg"
            alt="SilverBank Logo"
            width="48"
            height="48"
            className="sidebar__logo"
          />
          {isOpen && <h1 className="sidebar__title">Silver Bank</h1>}
        </div>

        <div className="sidebar__content">
          <nav className="sidebar__nav">
            <ul className="sidebar__nav-list">
              {navItems.map((item) => (
                <li key={item.path} className="sidebar__nav-item">
                  <button
                    className={`sidebar__nav-link ${
                      isActive(item.path) ? "sidebar__nav-link--active" : ""
                    }`}
                    onClick={() => {
                      navigate(item.path);
                      if (isMobile) toggleSidebar();
                    }}
                    data-tooltip-id={`tooltip-${item.label}`}
                    data-tooltip-content={item.label}
                    aria-current={isActive(item.path) ? "page" : undefined}
                  >
                    <span className="sidebar__nav-icon">{item.icon}</span>
                    {isOpen && (
                      <span className="sidebar__nav-label">{item.label}</span>
                    )}
                  </button>
                  {!isOpen && (
                    <Tooltip
                      id={`tooltip-${item.label}`}
                      place="right"
                      effect="solid"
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
      </aside>
    </>
  );
};

export default Sidebar;
