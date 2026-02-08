import React from 'react';
import './Pricing.css';

const Pricing = () => {
  const pricingPlans = [
    {
      type: '3 BHK',
      price: '₹35.51',
      unit: 'Lacs',
      features: ['With Car Parking', '1251 Sq. Ft.', '11 Ft. Height', 'Premium Finishes'],
      popular: false
    },
    {
      type: '4 BHK',
      price: '₹71',
      unit: 'Lacs',
      features: ['Starting From', '1402-1558.5 Sq. Ft.', '11-11.5 Ft. Height', 'Luxury Finishes'],
      popular: true
    }
  ];

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <h2 className="section-title">Pricing & Offers</h2>
        <p className="section-subtitle">
          Affordable luxury living with flexible payment options
        </p>

        <div className="pricing-grid">
          {pricingPlans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && (
                <div className="popular-badge">
                  <span>Most Popular</span>
                </div>
              )}
              
              <div className="card-header">
                <div className="plan-type">{plan.type}</div>
                <div className="plan-price">
                  <span className="price-currency">₹</span>
                  <span className="price-amount">{plan.price}</span>
                  <span className="price-unit">{plan.unit}</span>
                </div>
              </div>

              <div className="card-features">
                <ul className="features-list">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="feature-item">
                      <span className="check-icon">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-cta">
                <a href="#contact" className="pricing-btn">Book Now</a>
              </div>
            </div>
          ))}
        </div>

        <div className="pricing-offers">
          <div className="offer-card">
            <div className="offer-header">
              <span className="offer-icon">🎉</span>
              <h3 className="offer-title">Diwali Special Offer</h3>
            </div>
            <div className="offer-content">
              <p className="offer-description">
                Special discounts available on our first 11 bookings. 
                Limited time offer - don't miss out!
              </p>
              <div className="offer-highlights">
                <div className="highlight">
                  <span className="highlight-icon">🏠</span>
                  <span>Sample House Ready</span>
                </div>
                <div className="highlight">
                  <span className="highlight-icon">🎁</span>
                  <span>Free Amenities Included</span>
                </div>
                <div className="highlight">
                  <span className="highlight-icon">📅</span>
                  <span>Bhumipujan: 15/02/2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pricing-note">
          <div className="note-icon">💡</div>
          <p className="note-text">
            Prices are subject to change. Contact us for the latest pricing and special offers. 
            Visit our site office for detailed information and to view the sample house.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

