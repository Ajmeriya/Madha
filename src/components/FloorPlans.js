import React, { useState } from 'react';
import './FloorPlans.css';

const FloorPlans = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const floorPlans = [
    {
      id: 1,
      type: '4 BHK',
      size: '1558.5 Sq. Ft.',
      height: '11.5 Ft.',
      roadWidth: '13.00 Meter Wide Road',
      description: 'Spacious 4 bedroom bungalow with modern design and premium finishes',
      features: ['4 Bedrooms', 'Living Room', 'Kitchen', 'Dining Area', 'Bathrooms', 'Balcony', 'Car Parking'],
      groundFloorImage: '/images/floor-plans/4bhk-1558-ground.jpg',
      firstFloorImage: '/images/floor-plans/4bhk-1558-first.jpg',
      dimensions: '16.75m x 11" (5\' - 11")'
    },
    {
      id: 2,
      type: '4 BHK',
      size: '1402 Sq. Ft.',
      height: '11 Ft.',
      roadWidth: '12.00 Meter Wide Road',
      description: 'Elegant 4 bedroom bungalow with premium finishes and modern architecture',
      features: ['4 Bedrooms', 'Living Room', 'Kitchen', 'Dining Area', 'Bathrooms', 'Balcony', 'Car Parking'],
      groundFloorImage: '/images/floor-plans/4bhk-1402-ground.jpg',
      firstFloorImage: '/images/floor-plans/4bhk-1402-first.jpg',
      dimensions: '4.00m x 12" (12\' - 4")'
    },
    {
      id: 3,
      type: '3 BHK',
      size: '1251 Sq. Ft.',
      height: '11 Ft.',
      roadWidth: '12.00 Meter Wide Road',
      description: 'Comfortable 3 bedroom bungalow perfect for families with modern amenities',
      features: ['3 Bedrooms', 'Living Room', 'Kitchen', 'Dining Area', 'Bathrooms', 'Balcony', 'Car Parking'],
      groundFloorImage: '/images/floor-plans/3bhk-1251-ground.jpg',
      firstFloorImage: '/images/floor-plans/3bhk-1251-first.jpg',
      dimensions: '12.00 Meter Wide Road'
    }
  ];

  return (
    <section id="floor-plans" className="floor-plans">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Floor Plans</h2>
          <p className="section-subtitle">
            Thoughtfully designed layouts to suit your lifestyle needs
          </p>
        </div>

        <div className="floor-plans-container">
          {floorPlans.map((plan) => (
            <div key={plan.id} className="floor-plan-wrapper">
              <div className="floor-plan-card">
                <div className="plan-header-modern">
                  <div className="plan-type-badge">
                    <span className="plan-type">{plan.type}</span>
                    <span className="plan-size">{plan.size}</span>
                  </div>
                  <div className="plan-badge-modern">Premium</div>
                </div>
                
                <div className="plan-image-gallery">
                  <div className="plan-image-container">
                    <div className="image-label">Ground Floor</div>
                    <div className="plan-image-wrapper">
                      <img 
                        src={plan.groundFloorImage} 
                        alt={`${plan.type} Ground Floor Plan`}
                        className="plan-image"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="image-placeholder">
                        <div className="placeholder-content">
                          <div className="placeholder-icon">🏠</div>
                          <p className="placeholder-text">Ground Floor Layout</p>
                          <p className="placeholder-note">Add your floor plan image here</p>
                          <p className="placeholder-dimensions">{plan.dimensions}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="plan-image-container">
                    <div className="image-label">First Floor</div>
                    <div className="plan-image-wrapper">
                      <img 
                        src={plan.firstFloorImage} 
                        alt={`${plan.type} First Floor Plan`}
                        className="plan-image"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="image-placeholder">
                        <div className="placeholder-content">
                          <div className="placeholder-icon">🏠</div>
                          <p className="placeholder-text">First Floor Layout</p>
                          <p className="placeholder-note">Add your floor plan image here</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="plan-info-section">
                  <div className="plan-specs">
                    <div className="spec-item">
                      <span className="spec-icon">📐</span>
                      <div className="spec-content">
                        <span className="spec-label">Total Area</span>
                        <span className="spec-value">{plan.size}</span>
                      </div>
                    </div>
                    <div className="spec-item">
                      <span className="spec-icon">📏</span>
                      <div className="spec-content">
                        <span className="spec-label">Height</span>
                        <span className="spec-value">{plan.height}</span>
                      </div>
                    </div>
                    <div className="spec-item">
                      <span className="spec-icon">🛣️</span>
                      <div className="spec-content">
                        <span className="spec-label">Road Width</span>
                        <span className="spec-value">{plan.roadWidth}</span>
                      </div>
                    </div>
                  </div>

                  <div className="plan-description-modern">
                    <p>{plan.description}</p>
                  </div>

                  <div className="plan-features-modern">
                    <h4 className="features-title-modern">Key Features</h4>
                    <div className="features-grid-modern">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="feature-item-modern">
                          <span className="feature-check-modern">✓</span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="plan-cta-modern">
                  <a href="#contact" className="plan-btn-modern">
                    <span>Get More Details</span>
                    <span className="btn-arrow">→</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="floor-plans-note-modern">
          <div className="note-icon-modern">ℹ️</div>
          <div className="note-content-modern">
            <h3 className="note-title-modern">Floor Plan Specifications</h3>
            <p className="note-description-modern">
              All floor plans are designed by professional architects with attention to detail. 
              Visit our site office to view detailed layouts, 3D models, and the sample house.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FloorPlans;

