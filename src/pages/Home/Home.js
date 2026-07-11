import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import logo from '../../assets/octo-intra-logo.png';
import './Home.css';

/* ─── Data ─────────────────────────────────────────────────────────────── */
const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="36" height="36">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Permanent Staffing',
    desc: 'Full-cycle recruitment for permanent roles — from sourcing and screening to offer management across all levels.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="36" height="36">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
    title: 'Contract Staffing',
    desc: 'Flexible, project-based workforce deployment with full statutory compliance and easy temp-to-perm conversion.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="36" height="36">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    title: 'Background Verification',
    desc: 'Comprehensive pre-employment checks: identity, education, employment history, and criminal records.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="36" height="36">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: 'Payroll Management',
    desc: 'Accurate, on-time payroll processing with full statutory compliance — PF, ESI, TDS and professional tax.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="36" height="36">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ),
    title: 'Training & Development',
    desc: 'Industry-relevant upskilling programs — domain training, leadership development, and e-learning modules.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="36" height="36">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
    title: 'Executive Search',
    desc: 'Research-led, discreet search for C-suite and senior leadership roles aligned with your culture and vision.',
  },
];

const industries = [
  { icon: '⚙️', name: 'Engineering' },
  { icon: '💻', name: 'Information Technology' },
  { icon: '🏥', name: 'Healthcare & Pharma' },
  { icon: '🏦', name: 'Banking & Finance' },
  { icon: '🚚', name: 'Logistics' },
  { icon: '🛒', name: 'Retail & E-Commerce' },
  { icon: '🏗️', name: 'Construction' },
  { icon: '📡', name: 'Telecom & Media' },
  { icon: '✈️', name: 'Hospitality' },
  { icon: '🎓', name: 'Education' },
];

const whyUs = [
  { icon: '🎯', title: 'Precision Matching', desc: 'Deep domain expertise ensures every hire is skills-matched and culture-fit.' },
  { icon: '⚡', title: 'Speed & Agility', desc: 'Our extensive talent network fills roles in days, not weeks.' },
  { icon: '🌐', title: 'Pan-India Reach', desc: 'Strong presence across metro cities and tier-2 markets.' },
  { icon: '🛡️', title: 'Zero-Risk Compliance', desc: 'Full statutory compliance — PF, ESI, Contract Labour Act.' },
];

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function Home() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Octo Intra Solutions',
    url: 'https://octointra.com',
    logo: 'https://octointra.com/logo.png',
    description:
      'Octo Intra Solutions is an end-to-end workforce partner delivering permanent staffing, contract hiring, executive search, and HR consulting.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bangalore',
      addressCountry: 'IN',
    },
    sameAs: [],
    foundingDate: '2026',
    serviceType: [
      'Permanent Staffing',
      'Contract Staffing',
      'Background Verification',
      'Payroll Management',
      'Training & Development',
      'Executive Search',
    ],
  };

  return (
    <div className="home">
      <Helmet>
        <title>Octo Intra Solutions | Recruitment & Workforce Solutions</title>
        <meta
          name="description"
          content="Octo Intra Solutions is your end-to-end workforce partner — permanent staffing, contract hiring, executive search, payroll, and HR consulting across India."
        />
        <meta
          name="keywords"
          content="recruitment agency Bangalore, staffing solutions India, permanent staffing, contract staffing, executive search, payroll management, HR consulting"
        />
        <link rel="canonical" href="https://octointra.com/" />
        <meta property="og:title" content="Octo Intra Solutions | Recruitment & Workforce Solutions" />
        <meta
          property="og:description"
          content="End-to-end workforce partner — staffing, hiring, executive search and HR consulting."
        />
        <meta property="og:url" content="https://octointra.com/" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      {/* ── HERO ── */}
      <section className="home-hero">
        <div className="home-hero__bg-grid" aria-hidden="true" />
        <div className="home-hero__glow home-hero__glow--1" aria-hidden="true" />
        <div className="home-hero__glow home-hero__glow--2" aria-hidden="true" />

        <div className="home-hero__container">
          <div className="home-hero__content">
            <div className="home-hero__badge">
              <span className="home-hero__badge-dot" />
              A New-Age Workforce Partner — Just Getting Started
            </div>

            <h1 className="home-hero__title">
              Connecting
              <span className="home-hero__accent"> Talent</span>
              {' '}with<br />
              <span className="home-hero__gradient">Opportunity</span>
            </h1>

            <p className="home-hero__subtitle">
              Octo Intra Solutions is your end-to-end workforce partner — delivering permanent
              staffing, contract hiring, executive search, and HR consulting. We bring the
              precision and agility of a startup to every hire we make.
            </p>

            <div className="home-hero__actions">
              <Link to="/placement" className="btn btn--hero-primary">
                Explore Opportunities
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link to="/about" className="btn btn--hero-outline">
                About Us
              </Link>
            </div>
          </div>

          <div className="home-hero__visual" aria-hidden="true">
            <div className="home-hero__ring home-hero__ring--outer" />
            <div className="home-hero__ring home-hero__ring--mid" />
            <div className="home-hero__logo-wrap">
              <img src={logo} alt="Octo Intra Solutions" className="home-hero__logo-img" />
            </div>
            <div className="home-hero__float home-hero__float--a">
              <span className="home-hero__float-emoji">🚀</span>
              <div>
                <div className="home-hero__float-val">2026</div>
                <div className="home-hero__float-lbl">Est. Year</div>
              </div>
            </div>
            <div className="home-hero__float home-hero__float--b">
              <span className="home-hero__float-emoji">💼</span>
              <div>
                <div className="home-hero__float-val">6+</div>
                <div className="home-hero__float-lbl">Industries</div>
              </div>
            </div>
          </div>
        </div>

        <div className="home-hero__scroll" aria-hidden="true">
          <div className="home-hero__scroll-dot" />
        </div>
      </section>

      {/* ── WELCOME BANNER ── */}
      <section className="home-welcome">
        <div className="home-welcome__container">
          <div className="home-welcome__text">
            <div className="section-eyebrow">Welcome</div>
            <h2 className="section-title">
              Your Complete <span className="text-teal">HR & Workforce</span> Partner
            </h2>
            <p>
              At Octo Intra Solutions, we provide a wide range of services to meet all your HR
              needs. From recruitment and onboarding to training and development, our experienced
              team has the tools and expertise to help you reach your goals.
            </p>
            <p>
              Whether you're a business looking to hire the right talent or a job seeker searching
              for your next big opportunity — we are your bridge to growth.
            </p>
            <Link to="/about" className="btn btn--outline-navy btn--md">
              Learn More About Us
            </Link>
          </div>
          <div className="home-welcome__cards">
            <div className="home-welcome__card home-welcome__card--teal">
              <div className="home-welcome__card-icon">🚀</div>
              <h3>For Job Seekers</h3>
              <p>Discover opportunities that match your skills, goals, and ambitions. Register now and let us find your perfect role.</p>
              <Link to="/placement" className="home-welcome__card-link">
                Explore Openings →
              </Link>
            </div>
            <div className="home-welcome__card home-welcome__card--blue">
              <div className="home-welcome__card-icon">🤝</div>
              <h3>Our Commitment</h3>
              <p>Founded in 2026, we are a fresh, agile team committed to honest, transparent, and quality-driven placements.</p>
              <Link to="/about" className="home-welcome__card-link">
                Know Our Story →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="home-services" aria-label="Our services">
        <div className="home-services__container">
          <div className="section-header-center">
            <div className="section-eyebrow">Our Services</div>
            <h2 className="section-title">
              Workforce Solutions <span className="text-teal">Built for Growth</span>
            </h2>
            <p className="section-sub">
              From single-role hiring to full enterprise workforce management — we cover the
              full spectrum of staffing and HR services.
            </p>
          </div>

          <div className="home-services__grid">
            {services.map((svc, i) => (
              <div key={i} className="service-card">
                <div className="service-card__icon-wrap">{svc.icon}</div>
                <h3 className="service-card__title">{svc.title}</h3>
                <p className="service-card__desc">{svc.desc}</p>
                <div className="service-card__line" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="home-why" aria-label="Why choose us">
        <div className="home-why__container">
          <div className="home-why__left">
            <div className="section-eyebrow section-eyebrow--light">Why Choose Us</div>
            <h2 className="section-title section-title--white">
              The Partner You Need to
              <span className="text-cyan"> Scale Your Team</span>
            </h2>
            <p className="home-why__desc">
              Octo Intra Solutions combines startup agility with enterprise-level expertise.
              We deliver workforce solutions that create real, measurable business outcomes.
            </p>
            <div className="home-why__stats-row">
              <div className="home-why__stat">
                <span className="home-why__stat-val">2026</span>
                <span className="home-why__stat-lbl">Founded</span>
              </div>
              <div className="home-why__divider" />
              <div className="home-why__stat">
                <span className="home-why__stat-val">6+</span>
                <span className="home-why__stat-lbl">Industries served</span>
              </div>
              <div className="home-why__divider" />
              <div className="home-why__stat">
                <span className="home-why__stat-val">100%</span>
                <span className="home-why__stat-lbl">Client focus</span>
              </div>
            </div>
            <Link to="/placement" className="btn btn--cyan btn--md">
              Start Hiring Today
            </Link>
          </div>
          <div className="home-why__right">
            {whyUs.map((item, i) => (
              <div key={i} className="home-why__card">
                <span className="home-why__card-icon">{item.icon}</span>
                <div>
                  <h4 className="home-why__card-title">{item.title}</h4>
                  <p className="home-why__card-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className="home-industries" aria-label="Industries we serve">
        <div className="home-industries__container">
          <div className="section-header-center">
            <div className="section-eyebrow">Industries</div>
            <h2 className="section-title">
              Sectors <span className="text-teal">We Are Ready to Serve</span>
            </h2>
          </div>
          <div className="home-industries__grid">
            {industries.map((ind, i) => (
              <div key={i} className="industry-pill">
                <span className="industry-pill__icon">{ind.icon}</span>
                <span className="industry-pill__name">{ind.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="home-cta" aria-label="Call to action">
        <div className="home-cta__container">
          <h2 className="home-cta__title">Ready to Build Your Dream Team?</h2>
          <p className="home-cta__desc">
            Talk to our workforce consultants today. Whether you're hiring one or a hundred,
            we have the talent and expertise to move fast.
          </p>
          <div className="home-cta__actions">
            <Link to="/placement" className="btn btn--cta-white">
              Explore Placements
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to="/about" className="btn btn--cta-outline">
              Know More
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
