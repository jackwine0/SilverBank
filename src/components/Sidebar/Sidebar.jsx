import React from 'react';
import { 
  FiHome, 
  FiDollarSign, 
  FiCreditCard, 
  FiSettings, 
  FiSend,
  FiLogOut,
  FiUser,
  FiMenu,
  FiX
} from 'react-icons/fi';
import { useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ userName, isOpen, isMobile, toggleSidebar }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile toggle button (hamburger) - only shows when sidebar is closed */}
      {isMobile && !isOpen && (
        <button className="sidebar-hamburger" onClick={toggleSidebar}>
          <FiMenu size={24} />
        </button>
      )}

      <div className={`sidebar ${isOpen ? 'open' : 'closed'} ${isMobile ? 'mobile' : ''}`}>
        {/* Close (X) button positioned top-right in mobile view */}
        {isMobile && isOpen && (
          <button className="sidebar-close" onClick={toggleSidebar}>
            <FiX size={24} />
          </button>
        )}

        <div className="sidebar-header">
          <img 
            src="https://res.cloudinary.com/duicyr28v/image/upload/v1745262714/1_Bo%C3%AEte_de_r%C3%A9ception_Direct_paedjl.jpg" 
            alt="SilverBank Logo" 
            className="sidebar-logo"
          />
          {isOpen && <span className="sidebar-brand">SilverBank</span>}
        </div>
        
        <div className="sidebar-content">
          <nav className="sidebar-nav">
            <ul>
              {[
                { path: '/dashboard', icon: <FiHome />, label: 'Dashboard' },
                { path: '/transactions', icon: <FiDollarSign />, label: 'Transactions' },
                { path: '/accounts', icon: <FiCreditCard />, label: 'Accounts' },
                { path: '/settings', icon: <FiSettings />, label: 'Settings' },
                { path: '/transfer', icon: <FiSend />, label: 'Transfer' },
              ].map((item) => (
                <li key={item.path}>
                  <a 
                    href={item.path} 
                    className={isActive(item.path) ? 'active' : ''}
                    title={item.label}
                    onClick={isMobile ? () => setIsOpen(false) : null}
                  >
                    <span className="sidebar-icon">{item.icon}</span>
                    {isOpen && <span>{item.label}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          
          <div className="sidebar-footer">
            <div className="user-info">
              <span className="sidebar-icon"><FiUser /></span>
              {isOpen && <span>{userName}</span>}
            </div>
            <a href="/logout" className="logout-button" title="Logout">
              <span className="sidebar-icon"><FiLogOut /></span>
              {isOpen && <span>Logout</span>}
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;