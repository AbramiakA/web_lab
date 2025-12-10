import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-main">
        <div className="footer-section footer-branding">
          <p>
            Your online store for certified high-quality gemstones from
            around the world.
          </p>
        </div>
        <div className="footer-section footer-logo">
          <div className="logo-box">💎 GemStore</div>
        </div>
        <div className="footer-section footer-social">
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">LinkedIn</a>
          <a href="#">Google+</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} GemStore. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;