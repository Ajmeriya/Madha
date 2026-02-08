import React from 'react';
import './SpecialOffer.css';

const SpecialOffer = () => {
  return (
    <section className="special-offer">
      <div className="offer-container">
        <div className="offer-badge">
          <span className="offer-icon">🎉</span>
          <span className="offer-label">SPECIAL OFFER</span>
        </div>
        
        <div className="offer-content">
          <div className="offer-main">
            <h2 className="offer-title">Diwali Offer</h2>
            <p className="offer-subtitle">On Our First 11 Bookings</p>
            <div className="offer-message">
              <p className="gujarati-text">દિવાળીમાં બધે ડિસ્કાઉન્ટ</p>
              <p className="gujarati-text">તો માધવ ગ્રીન વેલીમાં કેમ નહિ!</p>
            </div>
            <div className="offer-cta">
              <a href="#contact" className="offer-btn">FOR OFFER VISIT SITE OFFICE</a>
            </div>
          </div>

          <div className="offer-highlights">
            <div className="highlight-card">
              <div className="card-icon">🏠</div>
              <div className="card-content">
                <span className="card-label">Starting From</span>
                <span className="card-value">₹71 Lacs</span>
              </div>
            </div>
            <div className="highlight-card">
              <div className="card-icon">🚗</div>
              <div className="card-content">
                <span className="card-label">3 BHK with</span>
                <span className="card-value">Car Parking</span>
              </div>
            </div>
            <div className="highlight-card">
              <div className="card-icon">💰</div>
              <div className="card-content">
                <span className="card-label">Special Price</span>
                <span className="card-value">₹35.51 Lacs</span>
              </div>
            </div>
          </div>
        </div>

        <div className="offer-event">
          <div className="event-icon">🕉️</div>
          <div className="event-details">
            <p className="event-label">Bhumipujan</p>
            <p className="event-date">15/02/2026</p>
            <p className="event-occasion">Mahashivratri</p>
          </div>
          <div className="event-icon">🕉️</div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;

