import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/octo-intra-logo.png';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero" aria-label="Hero section">
      {/* Animated background particles */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__bg-circle hero__bg-circle--1" />
        <div className="hero__bg-circle hero__bg-circle--2" />
        <div className="hero__bg-circle hero__bg-circle--3" />
        <div className="hero__grid" />
      </div>

      <div className="hero__container">
        <div className="hero__content">
          {/* Badge */}
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Newly Launched in 2026 — Building India's Next Workforce Brand
          </div>

          {/* Headline */}
          <h1 className="hero__title">
            Connecting
            <span className="hero__title-accent"> Talent </span>
            with
            <br />
            <span className="hero__title-gradient">Opportunity</span>
          </h1>

          {/* Sub */}
          <p className="hero__subtitle">
            Octo Intra Solutions is your end-to-end workforce partner — delivering permanent
            staffing, contract hiring, executive search, and HR consulting services across
            10+ industries. We match the right people with the right roles, fast.
          </p>

          {/* CTAs */}
          <div className="hero__actions">
            <Link to="/services" className="btn btn--primary btn--lg">
              Explore Services
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to="/contact" className="btn btn--outline btn--lg hero__btn-outline">
              Talk to Us
            </Link>
          </div>

          {/* Quick features */}
          <div className="hero__features">
            {['6+ Industries', 'Bangalore Based', 'Fast Turnaround'].map((f) => (
              <div key={f} className="hero__feature">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* Visual side */}
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__logo-wrap">
            <div className="hero__logo-ring" />
            <div className="hero__logo-ring hero__logo-ring--2" />
            <img src={logo} alt="Octo Intra Solutions" className="hero__logo-svg" />
          </div>

          {/* Floating cards */}
          <div className="hero__float hero__float--tl">
            <div className="hero__float-icon">🚀</div>
            <div>
              <div className="hero__float-value">2026</div>
              <div className="hero__float-label">Founded</div>
            </div>
          </div>
          <div className="hero__float hero__float--br">
            <div className="hero__float-icon">💼</div>
            <div>
              <div className="hero__float-value">6+</div>
              <div className="hero__float-label">Industries</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-dot" />
      </div>
    </section>
  );
};

export default HeroSection;
