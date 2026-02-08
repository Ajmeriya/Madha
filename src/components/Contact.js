import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">
          Get in touch with us to know more about Madhav Green Valley
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3 className="info-title">Phone Numbers</h3>
              <div className="info-details">
                <a href="tel:9409400034" className="contact-link">
                  <span className="link-icon">📱</span>
                  <span>94094 00034</span>
                </a>
                <a href="tel:9712715991" className="contact-link">
                  <span className="link-icon">📱</span>
                  <span>97127 15991</span>
                </a>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3 className="info-title">Location</h3>
              <div className="info-details">
                <p className="address-text">
                  B/H Greenpine-2, Near Sandhiya Pull Naghedi, Jamnagar
                </p>
                <a 
                  href="https://maps.google.com/?q=B/H+Greenpine-2,+Near+Sandhiya+Pull+Naghedi,+Jamnagar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-link"
                >
                  <span className="link-icon">🗺️</span>
                  <span>View on Map</span>
                </a>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">🕐</div>
              <h3 className="info-title">Site Office Hours</h3>
              <div className="info-details">
                <p className="hours-text">
                  <span className="day">Monday - Sunday</span>
                  <span className="time">10:00 AM - 7:00 PM</span>
                </p>
                <p className="note-text">
                  Visit us to view the sample house and get detailed information
                </p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📅</div>
              <h3 className="info-title">Special Event</h3>
              <div className="info-details">
                <p className="event-text">
                  <span className="event-label">Bhumipujan</span>
                  <span className="event-date">15/02/2026</span>
                  <span className="event-occasion">Mahashivratri</span>
                </p>
                <p className="event-note">
                  Join us on this auspicious occasion
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <div className="form-card">
              <h3 className="form-title">Quick Inquiry</h3>
              <p className="form-subtitle">
                Fill in your details and we'll get back to you soon
              </p>
              <form className="contact-form">
                <div className="form-group">
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <select className="form-input" required>
                    <option value="">Interested In</option>
                    <option value="3bhk">3 BHK</option>
                    <option value="4bhk">4 BHK</option>
                    <option value="both">Both</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea 
                    placeholder="Your Message (Optional)" 
                    className="form-input form-textarea"
                    rows="4"
                  ></textarea>
                </div>
                <button type="submit" className="form-submit">
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="contact-cta">
          <div className="cta-content">
            <h3 className="cta-title">વહેલી તકે આવજો Valley માં બંગ્લો માટે</h3>
            <p className="cta-subtitle">Come soon for a bungalow in Valley</p>
            <div className="cta-buttons">
              <a href="tel:9409400034" className="cta-btn primary">
                <span>📞</span>
                <span>Call Now</span>
              </a>
              <a href="#pricing" className="cta-btn secondary">
                <span>💰</span>
                <span>View Pricing</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

