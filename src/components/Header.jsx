// Header.jsx
import React from 'react';

const Header = ({ type = "title", title, subtitle, user }) => {
  return (
    <div className="text-center py-6">
      {type === "title" && (
        <>
          <h1 className="text-2xl font-semibold">{title}</h1>
          {subtitle && <p className="text-gray-400 mt-1">{subtitle}</p>}
        </>
      )}

      {(type === "user" || type === "greeting") && user && (
        <>
          <h2 className="text-2xl font-semibold">
            {type === "greeting" ? "Hello" : "Welcome"}, {user} 👋
          </h2>
          {subtitle && <p className="text-gray-400 mt-1">{subtitle}</p>}
        </>
      )}
    </div>
  );
};

export default Header;