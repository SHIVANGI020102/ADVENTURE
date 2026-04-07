import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <h2>ADVENTURE</h2>
            <p>Explore the world with us</p>
          </div>
          <div className="footer-text">
            <p>&copy; {currentYear} ADVENTURE Travel & Tourism. All rights reserved.</p>
            <p>Made with ❤️ for travel enthusiasts</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
