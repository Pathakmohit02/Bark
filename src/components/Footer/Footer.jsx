import React from 'react';
import './Footer.css';
import { FaTwitter, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { FaStar } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-top">
        <div className="footer-column">
          <h4>For Customers</h4>
          <ul>
            <li><a href="#">Find a Professional</a></li>
            <li><a href="#">How it works</a></li>
            <li><a href="#">Login</a></li>
            <li><a href="#">Mobile App</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>For Professionals</h4>
          <ul>
            <li><a href="#">How it works</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Join as a Professional</a></li>
            <li><a href="#">Help centre</a></li>
            <li><a href="#">Mobile App</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>About</h4>
          <ul>
            <li><a href="#">About Bark</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Press</a></li>
          </ul>
        </div>
        <div className="footer-column footer-contact">
          <h4>Need help?</h4>
          <button className="contact-us-button">Contact us</button>
          <div className="social-icons">
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
          <div className="location">
            <img src="/sg.png" alt="Singapore Flag" className="flag-icon" />
            <span>Singapore</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Bark.com Global Limited. Terms & Conditions / Cookie policy / Privacy policy</p>
        <div className="trustpilot-rating">
          <p>★ Trustpilot</p>
          <div className="star-rating-footer">
            <FaStar className="star-filled" /><FaStar className="star-filled" /><FaStar className="star-filled" /><FaStar className="star-filled" /><FaStar className="star-empty" />
          </div>
          <p>TrustScore 4.1</p>
          <p>105,051 reviews</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
