import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <Link to="/">
            <img src={assets.logo1} className="logo" />
          </Link>
          <p className="pra">
            DishDrop Ls brings you a wide variety of delicious meals made with
            fresh ingredients. We are committed to fast delivery, great taste,
            and the best customer experience.
          </p>
          <div className="footer-social-icon">
            <img src={assets.facebook_icon} />
            <img src={assets.twitter_icon} />
            <img src={assets.linkedin_icon} />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Devivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>Get In TOUCH</h2>
          <ul>
            <li>+27 711385640</li>
            <li>rodriguezserobe@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        © Copyright {new Date().getFullYear()} DishDrop Ls. All rights reserved.
      </p>
    </div>
  );
};

export default Footer;
