import React from 'react';
import './Header.css'; // Import the CSS

const Header = ({ type = "title", title, subtitle, user }) => {
  return (
    <div className="header-container">
      {type === "title" && (
        <>
          <h1 className="header-title">{title}</h1>
          {subtitle && <p className="header-subtitle">{subtitle}</p>}
        </>
      )}

      {(type === "user" || type === "greeting") && user && (
        <>
          <h2 className="header-greeting">
            {type === "greeting" ? "Hello" : "Welcome"}, {user} 👋
          </h2>
          {subtitle && <p className="header-subtitle">{subtitle}</p>}
        </>
      )}
    </div>
  );
};

export default Header;