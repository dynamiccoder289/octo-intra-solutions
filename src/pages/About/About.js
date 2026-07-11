import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import logo from '../../assets/octo-intra-logo.png';
import './About.css';

const values = [
  { icon: '🎯', title: 'Precision', desc: 'We deliver exact matches, not shortlists of hope. Every placement is intentional.' },
  { icon: '🤝', title: 'Integrity', desc: 'Transparent communication with clients and candidates at every step.' },
  { icon: '⚡', title: 'Speed', desc: 'Our talent network enables us to move fast without compromising quality.' },
  { icon: '🌱', title: 'Growth', desc: 'We grow when our clients and candidates grow — our success is shared.' },
  { icon: '🌐', title: 'Inclusion', desc: 'Diverse talent pipelines that build equitable, future-ready workplaces.' },
  { icon: '🔒', title: 'Compliance', desc: 'Zero risk for clients — full statutory compliance at every engagement.' },
];

const team = [
  { name: 'Arjun Mehta', role: 'Founder & CEO', avatar: 'AM', bio: '15+ years in HR consulting across MNCs and startups. Passionate about building purpose-led organizations.' },
  { name: 'Divya Nair', role: 'Head of Recruitment', avatar: 'DN', bio: 'Expert in engineering and IT talent acquisition with a track record of 200+ leadership placements.' },
  { name: 'Rohan Singh', role: 'Head of Compliance', avatar: 'RS', bio: 'Labour law specialist ensuring seamless statutory compliance for 100+ corporate clients.' },
  { name: 'Kavitha Rao', role: 'Training Lead', avatar: 'KR', bio: 'Certified L&D consultant with experience designing programs for Fortune 500 companies across India.' },
];

export default function About() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Octo Intra Solutions',
    url: 'https://octointra.com/about',
    description:
      'Learn about Octo Intra Solutions — a Bangalore-based workforce and staffing company founded in 2026, serving 6+ industries across India.',
    mainEntity: {
      '@type': 'Organization',
      name: 'Octo Intra Solutions',
      foundingDate: '2026',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bangalore',
        addressCountry: 'IN',
      },
    },
  };

  return (
    <div className="about-page">
      <Helmet>
        <title>About Us | Octo Intra Solutions</title>
        <meta
          name="description"
          content="Learn about Octo Intra Solutions — a Bangalore-based workforce partner founded in 2026. Our mission, values, and team dedicated to smarter hiring."
        />
        <meta
          name="keywords"
          content="about Octo Intra Solutions, HR company Bangalore, staffing company India, recruitment firm, workforce partner"
        />
        <link rel="canonical" href="https://octointra.com/about" />
        <meta property="og:title" content="About Us | Octo Intra Solutions" />
        <meta
          property="og:description"
          content="Octo Intra Solutions — a fresh, agile workforce partner on a mission to make hiring faster, smarter, and more human."
        />
        <meta property="og:url" content="https://octointra.com/about" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      {/* ── PAGE HERO ── */}
      <div className="page-hero">
        <div className="page-hero__bg" aria-hidden="true" />
        <div className="page-hero__container">
          <div className="section-eyebrow section-eyebrow--light">About Us</div>
          <h1 className="page-hero__title">
            Connecting People,<br />
            <span className="text-gradient-hero">Powering Business</span>
          </h1>
          <p className="page-hero__desc">
            Octo Intra Solutions is a workforce and staffing company on a mission to make hiring
            faster, smarter, and more human — for employers and job seekers alike.
          </p>
        </div>
      </div>

      {/* ── ABOUT INTRO ── */}
      <section className="about-intro">
        <div className="about-intro__container">
          <div className="about-intro__visual">
            <div className="about-intro__logo-bg">
              <img src={logo} alt="Octo Intra Solutions" className="about-intro__logo-img" />
            </div>
            <div className="about-intro__badge about-intro__badge--1">
              <span className="about-intro__badge-val">2026</span>
              <span className="about-intro__badge-lbl">Founded</span>
            </div>
            <div className="about-intro__badge about-intro__badge--2">
              <span className="about-intro__badge-val">10+</span>
              <span className="about-intro__badge-lbl">Industries</span>
            </div>
            <div className="about-intro__badge about-intro__badge--3">
              <span className="about-intro__badge-val">Bangalore</span>
              <span className="about-intro__badge-lbl">Headquarters</span>
            </div>
          </div>

          <div className="about-intro__content">
            <div className="section-eyebrow">Our Story</div>
            <h2 className="section-title">Built by HR Professionals, <span className="text-teal">For HR Professionals</span></h2>
            <p>
              Octo Intra Solutions was founded in 2026 with a simple belief: the best companies
              are built by the best people, and finding those people shouldn't be this hard.
            </p>
            <p>
              Launched from Bangalore, we are a fresh, agile workforce partner ready to serve
              clients across 6+ industries. Our founding team brings hands-on experience from
              recruitment, HR consulting, and talent management backgrounds.
            </p>
            <p>
              We may be new, but our approach is sharp — domain-specific recruiters, fast
              turnarounds, and a genuine commitment to every placement we make.
            </p>
            <Link to="/placement" className="btn btn--outline-navy btn--md" style={{ width: 'fit-content' }}>
              Explore Opportunities
            </Link>
          </div>
        </div>
      </section>

      {/* ── MISSION + VISION ── */}
      <section className="about-mv">
        <div className="about-mv__container">
          <div className="about-mv__card about-mv__card--blue">
            <div className="about-mv__card-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To empower individuals and organizations by connecting the right talent with the
              right opportunities — enabling growth, productivity, and sustainable success
              for every stakeholder we serve.
            </p>
          </div>
          <div className="about-mv__card about-mv__card--teal">
            <div className="about-mv__card-icon">🔭</div>
            <h3>Our Vision</h3>
            <p>
              To be India's most trusted workforce solutions partner — known for precision,
              speed, and integrity — helping build future-ready organizations one great hire
              at a time.
            </p>
          </div>
          <div className="about-mv__card about-mv__card--dark">
            <div className="about-mv__card-icon">💡</div>
            <h3>Our Approach</h3>
            <p>
              We combine deep domain expertise with data-driven matching, ensuring every
              placement aligns with both the technical requirements and cultural values of
              the hiring organization.
            </p>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="about-values">
        <div className="about-values__container">
          <div className="section-header-center">
            <div className="section-eyebrow">Our Values</div>
            <h2 className="section-title">What We Stand For</h2>
            <p className="section-sub">
              Our values aren't wall art — they're operating principles that shape every client
              interaction, every hire, and every partnership we build.
            </p>
          </div>
          <div className="about-values__grid">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <span className="value-card__icon">{v.icon}</span>
                <h3 className="value-card__title">{v.title}</h3>
                <p className="value-card__desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="about-team">
        <div className="about-team__container">
          <div className="section-header-center">
            <div className="section-eyebrow">Our Team</div>
            <h2 className="section-title">
              The People <span className="text-teal">Behind the Matches</span>
            </h2>
          </div>
          <div className="about-team__grid">
            {team.map((member, i) => (
              <div key={i} className="team-card">
                <div className="team-card__avatar">{member.avatar}</div>
                <h3 className="team-card__name">{member.name}</h3>
                <span className="team-card__role">{member.role}</span>
                <p className="team-card__bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta">
        <div className="about-cta__container">
          <h2>Ready to Partner With Us?</h2>
          <p>Join 200+ companies that trust Octo Intra Solutions for their workforce needs.</p>
          <Link to="/placement" className="btn btn--cta-white">
            Explore Placement Opportunities
          </Link>
        </div>
      </section>

    </div>
  );
}
