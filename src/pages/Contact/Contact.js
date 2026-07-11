import React, { useState } from 'react';
import './Contact.css';

const offices = [
  { city: 'Bangalore', address: 'Koramangala, Bangalore – 560034, Karnataka', phone: '+91 9908495500', email: 'bangalore@octointra.com' },
  { city: 'Mumbai', address: 'Bandra Kurla Complex, Mumbai – 400051, Maharashtra', phone: '+91 98765 43211', email: 'mumbai@octointra.com' },
  { city: 'Delhi NCR', address: 'Cyber City, Gurugram – 122002, Haryana', phone: '+91 98765 43212', email: 'delhi@octointra.com' },
];

const services = [
  'Permanent Staffing',
  'Contract Staffing',
  'Payroll Management',
  'Background Verification',
  'Training & Development',
  'Executive Search',
  'Other',
];

const Contact = () => {
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '', service: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Valid email is required';
    if (!form.service) newErrors.service = 'Please select a service';
    if (!form.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // In production, connect to backend / email service here
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="page-hero__bg" aria-hidden="true" />
        <div className="page-hero__container">
          <span className="section-badge section-badge--light">Contact Us</span>
          <h1 className="page-hero__title">
            Let's Start a
            <span className="text-gradient"> Conversation</span>
          </h1>
          <p className="page-hero__desc">
            Whether you're looking to hire, seeking a job, or want to explore a partnership —
            our team is ready to help.
          </p>
        </div>
      </div>

      {/* Contact content */}
      <section className="contact-content">
        <div className="contact-content__container">
          {/* Info side */}
          <div className="contact-info">
            <h2 className="contact-info__title">Get in Touch</h2>
            <p className="contact-info__desc">
              Fill out the form and a consultant will get back to you within 24 business hours.
            </p>

            <div className="contact-info__items">
              <div className="contact-info__item">
                <div className="contact-info__item-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1 19.79 19.79 0 0 1 1.61 4.47 2 2 0 0 1 3.59 2.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <div className="contact-info__item-label">Phone</div>
                  <div className="contact-info__item-value">+91 9908495500</div>
                </div>
              </div>
              <div className="contact-info__item">
                <div className="contact-info__item-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <div className="contact-info__item-label">Email</div>
                  <div className="contact-info__item-value">octointrasolutionspvtltd.com</div>
                </div>
              </div>
              <div className="contact-info__item">
                <div className="contact-info__item-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <div className="contact-info__item-label">Business Hours</div>
                  <div className="contact-info__item-value">Mon – Sat, 9:00 AM – 6:30 PM IST</div>
                </div>
              </div>
            </div>

            {/* Offices */}
            <div className="contact-offices">
              <h3 className="contact-offices__title">Our Offices</h3>
              {offices.map((o) => (
                <div key={o.city} className="contact-office">
                  <div className="contact-office__city">{o.city}</div>
                  <div className="contact-office__address">{o.address}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-success" role="alert">
                <div className="contact-success__icon">✅</div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. A consultant will contact you within 24 hours.</p>
                <button
                  className="btn btn--primary btn--md"
                  onClick={() => { setSubmitted(false); setForm({ name: '', company: '', email: '', phone: '', service: '', message: '' }); }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Contact form">
                <h2 className="contact-form__title">Send Us a Message</h2>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name <span aria-hidden="true">*</span></label>
                    <input
                      type="text" id="name" name="name"
                      className={`form-input${errors.name ? ' form-input--error' : ''}`}
                      placeholder="Your full name"
                      value={form.name} onChange={handleChange}
                      aria-required="true"
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && <span id="name-error" className="form-error" role="alert">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="company" className="form-label">Company Name</label>
                    <input
                      type="text" id="company" name="company"
                      className="form-input"
                      placeholder="Your company (optional)"
                      value={form.company} onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address <span aria-hidden="true">*</span></label>
                    <input
                      type="email" id="email" name="email"
                      className={`form-input${errors.email ? ' form-input--error' : ''}`}
                      placeholder="you@company.com"
                      value={form.email} onChange={handleChange}
                      aria-required="true"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && <span id="email-error" className="form-error" role="alert">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone Number</label>
                    <input
                      type="tel" id="phone" name="phone"
                      className="form-input"
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone} onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="service" className="form-label">Service Interested In <span aria-hidden="true">*</span></label>
                  <select
                    id="service" name="service"
                    className={`form-input form-select${errors.service ? ' form-input--error' : ''}`}
                    value={form.service} onChange={handleChange}
                    aria-required="true"
                    aria-describedby={errors.service ? 'service-error' : undefined}
                  >
                    <option value="">Select a service...</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.service && <span id="service-error" className="form-error" role="alert">{errors.service}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message <span aria-hidden="true">*</span></label>
                  <textarea
                    id="message" name="message"
                    className={`form-input form-textarea${errors.message ? ' form-input--error' : ''}`}
                    placeholder="Tell us about your requirement..."
                    rows="5"
                    value={form.message} onChange={handleChange}
                    aria-required="true"
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && <span id="message-error" className="form-error" role="alert">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn--primary btn--full">
                  Send Message
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
