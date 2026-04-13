import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header-contents">
        <h2>Order Your Favourite Food Here</h2>
        <p>
          Choose from your favourite dishes, enjoy fast delivery, and experience
          great taste right at your doorstep with just a few clicks.
        </p>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default Header;
