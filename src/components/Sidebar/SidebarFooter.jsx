import React from "react";
import { FiLogOut } from "react-icons/fi";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";
import { Tooltip } from "react-tooltip"; // Add this import
import "./SidebarFooter.css";

const SidebarFooter = ({ userName, userEmail, isOpen }) => {
  const navigate = useNavigate();

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error.message);
      alert("Failed to logout. Please try again.");
    }
  };

  const nameInitial = userName?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="sidebar-footer">
      <div className="user-details">
        <div 
          className="user-initial"
          aria-label={userName ? `User ${userName}` : "User"}
        >
          {nameInitial}
        </div>
        {isOpen && (
          <div className="user-text">
            <div className="user-name" title={userName}>
              {userName || "User"}
            </div>
            <div className="user-email" title={userEmail}>
              {userEmail || "No email"}
            </div>
          </div>
        )}
      </div>

      <button 
        className="logout-icon" 
        onClick={handleLogout}
        aria-label="Logout"
        data-tooltip-content="Logout"
        data-tooltip-id="logout-tooltip"
      >
        <FiLogOut size={20} />
      </button>
      {!isOpen && (
        <Tooltip id="logout-tooltip" place="right" effect="solid" />
      )}
    </div>
  );
};

export default SidebarFooter;