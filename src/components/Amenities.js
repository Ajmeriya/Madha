import React from 'react';
import './Amenities.css';

const Amenities = () => {
  const commonAmenities = [
    { icon: '🎠', name: "Kid's Play Area" },
    { icon: '🪑', name: 'Outside Seating' },
    { icon: '🏛️', name: 'Gazebo With Seating' },
    { icon: '🚗', name: 'Pickup / Drop Off Zone' },
    { icon: '🚧', name: 'Room Barrier' },
    { icon: '👴', name: 'Senior Citizen Area' },
    { icon: '🕉️', name: 'Temple' },
    { icon: '🛡️', name: '24 X 7 Security' },
    { icon: '📹', name: 'CCTV Camera' },
    { icon: '💧', name: 'I.M.C. Water Line' },
    { icon: '🛣️', name: 'Wide Road (40 Ft)' },
    { icon: '🚪', name: 'Single Entry / Exit' },
    { icon: '🧱', name: 'Boundary Wall' },
    { icon: '🅿️', name: 'Visitor Parking' },
    { icon: '💡', name: 'Street Light' },
    { icon: '🚰', name: 'Underground Drainage System' },
    { icon: '🏢', name: 'Main Gate (66th Security Room)' },
    { icon: '⚡', name: 'Electric Room' },
    { icon: '🔥', name: 'Fire System' },
  ];

  const freeAmenities = [
    { icon: '☀️', name: 'Solar Rooftop' },
    { icon: '🚿', name: 'Solar Water Heater' },
    { icon: '💧', name: 'Submersible Pump' },
    { icon: '⚡', name: 'GEB Meter' },
    { icon: '💧', name: 'Water Purifier' },
  ];

  return (
    <section id="amenities" className="amenities">
      <div className="container">
        <h2 className="section-title">Amenities</h2>
        <p className="section-subtitle">
          World-class amenities designed to enhance your lifestyle
        </p>

        <div className="amenities-section">
          <div className="free-amenities">
            <h3 className="amenities-category-title">
              <span className="title-icon">🎁</span>
              Free Amenities
            </h3>
            <div className="amenities-grid">
              {freeAmenities.map((amenity, index) => (
                <div key={index} className="amenity-card free">
                  <div className="amenity-icon">{amenity.icon}</div>
                  <div className="amenity-name">{amenity.name}</div>
                  <div className="free-badge">FREE</div>
                </div>
              ))}
            </div>
          </div>

          <div className="common-amenities">
            <h3 className="amenities-category-title">
              <span className="title-icon">🏆</span>
              Common Amenities
            </h3>
            <div className="amenities-grid">
              {commonAmenities.map((amenity, index) => (
                <div key={index} className="amenity-card">
                  <div className="amenity-icon">{amenity.icon}</div>
                  <div className="amenity-name">{amenity.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="amenities-note">
          <div className="note-icon">✨</div>
          <p className="note-text">
            All amenities are designed keeping in mind the comfort and convenience of our residents
          </p>
        </div>
      </div>
    </section>
  );
};

export default Amenities;

