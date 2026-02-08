import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Madhav Green Valley</h2>
        <p className="section-subtitle">
          Experience luxury living in the heart of Jamnagar with our premium 3 & 4 BHK bungalows
        </p>

        <div className="about-content">
          <div className="about-text">
            <div className="about-intro">
              <h3 className="intro-title">In the Valley of Greenery, A Mansion of Dreams</h3>
              <p className="intro-description">
                Madhav Green Valley represents the perfect blend of modern architecture and natural 
                beauty. Nestled in a serene location, our project offers spacious bungalows designed 
                to provide you and your family with the ultimate living experience.
              </p>
            </div>

            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">🏗️</div>
                <div className="feature-content">
                  <h4>Premium Construction</h4>
                  <p>Built with high-quality materials and modern construction techniques</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🌳</div>
                <div className="feature-content">
                  <h4>Green Living</h4>
                  <p>Surrounded by lush greenery and designed for sustainable living</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🏡</div>
                <div className="feature-content">
                  <h4>Spacious Layouts</h4>
                  <p>Thoughtfully designed 3 & 4 BHK bungalows with ample space</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📍</div>
                <div className="feature-content">
                  <h4>Prime Location</h4>
                  <p>Strategically located near Greenpine-2, with easy access to all amenities</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-visual">
            <div className="visual-card">
              <div className="card-header">
                <h4>Project Highlights</h4>
              </div>
              <div className="card-body">
                <div className="highlight-stat">
                  <span className="stat-number">3 & 4</span>
                  <span className="stat-label">BHK Bungalows</span>
                </div>
                <div className="highlight-stat">
                  <span className="stat-number">11-11.5</span>
                  <span className="stat-label">Ft. Height</span>
                </div>
                <div className="highlight-stat">
                  <span className="stat-number">40</span>
                  <span className="stat-label">Ft. Wide Road</span>
                </div>
                <div className="highlight-stat">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Security</span>
                </div>
              </div>
            </div>

            <div className="sample-house-badge">
              <span className="badge-text">Sample House READY</span>
              <span className="badge-icon">✅</span>
            </div>
          </div>
        </div>

        <div className="about-message">
          <div className="message-icon">💚</div>
          <p className="message-text">
            એક ઘર... જ્યાં લાગણીઓ અને સપનાઓ સાથે રહે છે...
          </p>
          <p className="message-translation">
            A home... where emotions and dreams reside together...
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

