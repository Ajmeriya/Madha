import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
        <div className="hero-pattern"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-icon">🏡</span>
          <span>Premium Residential Project</span>
        </div>
        
        <h1 className="hero-title">
          <span className="title-main">Madhav</span>
          <span className="title-accent">GREEN VALLEY</span>
        </h1>
        
        <p className="hero-subtitle">
          In the Valley of Greenery, A Mansion of Dreams
        </p>
        
        <div className="hero-tagline">
          <span className="tagline-icon">✨</span>
          <span>3 & 4 BHK GREEN BUNGALOWS</span>
          <span className="tagline-icon">✨</span>
        </div>

        <div className="hero-highlight">
          <div className="highlight-item">
            <div className="highlight-icon">📍</div>
            <div className="highlight-text">
              <span className="highlight-label">Location</span>
              <span className="highlight-value">Jamnagar</span>
            </div>
          </div>
          <div className="highlight-item">
            <div className="highlight-icon">📅</div>
            <div className="highlight-text">
              <span className="highlight-label">Bhumipujan</span>
              <span className="highlight-value">15/02/2026</span>
            </div>
          </div>
          <div className="highlight-item">
            <div className="highlight-icon">🎉</div>
            <div className="highlight-text">
              <span className="highlight-label">Special Event</span>
              <span className="highlight-value">Mahashivratri</span>
            </div>
          </div>
        </div>

        <div className="hero-cta">
          <a href="#contact" className="btn-primary">Book Your Visit</a>
          <a href="#floor-plans" className="btn-secondary">View Floor Plans</a>
        </div>

        <div className="hero-contact">
          <div className="contact-info">
            <span className="contact-icon">📞</span>
            <a href="tel:9409400034">94094 00034</a>
            <span className="separator">|</span>
            <a href="tel:9712715991">97127 15991</a>
          </div>
          <div className="contact-address">
            <span className="address-icon">📍</span>
            <span>B/H Greenpine-2, Near Sandhiya Pull Naghedi, Jamnagar</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-indicator">
          <span></span>
        </div>
      </div>
    </section>
  );
};

export default Hero;

