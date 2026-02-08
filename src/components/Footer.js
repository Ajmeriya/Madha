import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-icon">🌿</div>
              <div className="logo-text">
                <span className="logo-main">માધવ</span>
                <span className="logo-sub">GREEN VALLEY</span>
              </div>
            </div>
            <p className="footer-tagline">
              In the Valley of Greenery, A Mansion of Dreams
            </p>
            <p className="footer-description">
              3 & 4 BHK Green Bungalows in Jamnagar. Premium residential project with modern amenities 
              and sustainable living.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#amenities">Amenities</a></li>
              <li><a href="#floor-plans">Floor Plans</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Contact Info</h4>
            <div className="footer-contact">
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div className="contact-details">
                  <a href="tel:9409400034">94094 00034</a>
                  <a href="tel:9712715991">97127 15991</a>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <p className="contact-address">
                  B/H Greenpine-2, Near Sandhiya Pull Naghedi, Jamnagar
                </p>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Project Details</h4>
            <div className="project-details">
              <div className="detail-item">
                <span className="detail-label">Type:</span>
                <span className="detail-value">3 & 4 BHK Bungalows</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Location:</span>
                <span className="detail-value">Jamnagar</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Bhumipujan:</span>
                <span className="detail-value">15/02/2026</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Event:</span>
                <span className="detail-value">Mahashivratri</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-credits">
            <p>&copy; 2024 Madhav Green Valley. All rights reserved.</p>
            <p className="developer-note">
              Developed by <span>Madhav Green Group</span>
            </p>
          </div>
          <button className="scroll-top" onClick={scrollToTop}>
            <span>↑</span>
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

