import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/octo-intra-logo.png';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer__main">
        <div className="footer__container">
          {/* Brand col */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <img src={logo} alt="Octo Intra Solutions" className="footer__logo-img" />
              <div className="footer__brand-text">
                <span className="footer__brand-name">Octo Intra Solutions</span>
                <span className="footer__brand-tag">Workforce & Staffing Services</span>
              </div>
            </Link>
            <p className="footer__about">
              Your trusted partner for end-to-end workforce solutions — connecting talent
              with opportunity across India's fastest-growing sectors.
            </p>
            <div className="footer__social">
              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className="footer__social-link" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              {/* Twitter / X */}
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="footer__social-link" aria-label="Twitter / X">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="footer__social-link" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h3 className="footer__col-title">Services</h3>
            <ul className="footer__list">
              {['Permanent Staffing', 'Contract Staffing', 'Payroll Management',
                'Background Verification', 'Training & Development', 'Executive Search'].map((s) => (
                <li key={s}>
                  <Link to="/placement" className="footer__link">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h3 className="footer__col-title">Quick Links</h3>
            <ul className="footer__list">
              <li><Link to="/" className="footer__link">Home</Link></li>
              <li><Link to="/about" className="footer__link">About Us</Link></li>
              <li><Link to="/placement" className="footer__link">Placement Opportunity</Link></li>
              <li><Link to="/placement" className="footer__link">For Employers</Link></li>
              <li><Link to="/placement" className="footer__link">For Job Seekers</Link></li>
              <li><Link to="/placement" className="footer__link">Apply Now</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h3 className="footer__col-title">Contact Us</h3>
            <ul className="footer__contact-list">
              <li className="footer__contact-item">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>No.254/15,3rd Main Road,3rd Cross,Mahalakshmi Layout,Bangalore, Karnataka 560086, India</span>
              </li>
              <li className="footer__contact-item">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1 19.79 19.79 0 0 1 1.61 4.47 2 2 0 0 1 3.59 2.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span>+91 9908495500</span>
              </li>
              <li className="footer__contact-item">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>octointrasolutionspvtltd.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="footer__bottom-container">
          <p className="footer__copy">
            © {currentYear} Octo Intra Solutions. All rights reserved.
          </p>
          <div className="footer__bottom-links">
            <Link to="/" className="footer__bottom-link">Privacy Policy</Link>
            <Link to="/" className="footer__bottom-link">Terms of Service</Link>
            <Link to="/" className="footer__bottom-link">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
