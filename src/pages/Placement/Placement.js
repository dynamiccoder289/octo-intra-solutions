import { Fragment, useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import emailjs from '@emailjs/browser';
import './Placement.css';

const SERVICE_ID  = process.env.REACT_APP_EMAILJS_SERVICE_ID  || 'service_v3mgwet';
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_q7jao9n';
const PUBLIC_KEY  = process.env.REACT_APP_EMAILJS_PUBLIC_KEY  || '2-2UL516U-ZEmJc_A';
const IMGBB_KEY   = process.env.REACT_APP_IMGBB_API_KEY        || '4d8fe0ab8604d59390922849885e8d5b';

// Initialise once at module load — @emailjs/browser v4 requires options object
emailjs.init({ publicKey: PUBLIC_KEY });

/* ─── Data ─────────────────────────────────────────────────────────────── */
const steps = [
  { step: '01', icon: '📋', title: 'Apply Online', desc: 'Submit your application and profile through our simple online form.' },
  { step: '02', icon: '📞', title: 'Consultant Call', desc: 'A dedicated placement consultant reviews your profile and connects with you.' },
  { step: '03', icon: '🎯', title: 'Role Matching', desc: 'We match your skills and goals to the best-fit openings in our network.' },
  { step: '04', icon: '🤝', title: 'Interview Support', desc: 'We prepare you thoroughly and coordinate interviews with hiring companies.' },
  { step: '05', icon: '🎉', title: 'Offer & Onboarding', desc: 'We negotiate the best offer and support your smooth transition into the role.' },
];

/* Form steps config */
const FORM_STEPS = [
  { id: 1, label: 'Personal', icon: '👤' },
  { id: 2, label: 'Identity', icon: '🪪' },
  { id: 3, label: 'Education', icon: '🎓' },
  { id: 4, label: 'Career',   icon: '💼' },
];

const BLOOD_GROUPS = ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−'];
const QUALIFICATIONS = [
  { value: '10th',     label: '10th / SSLC' },
  { value: '12th',     label: '12th / PUC / HSC' },
  { value: 'diploma',  label: 'Diploma' },
  { value: 'iti',      label: 'ITI' },
  { value: 'be-btech', label: 'B.E / B.Tech' },
  { value: 'bsc',      label: 'B.Sc' },
  { value: 'bca',      label: 'BCA' },
  { value: 'bcom',     label: 'B.Com' },
  { value: 'bba',      label: 'BBA' },
  { value: 'me-mtech', label: 'M.E / M.Tech' },
  { value: 'mba',      label: 'MBA' },
  { value: 'mca',      label: 'MCA' },
  { value: 'phd',      label: 'Ph.D' },
];

const EMPTY_FORM = {
  name: '', email: '', phone: '', gender: '',
  dob: '', bloodGroup: '', aadhar: '',
  qualification: '', collegeName: '',
  role: '', permAddress: '', photo: null,
};

/* ─── Field helper – defined OUTSIDE component to prevent remount on render ── */
const Field = ({ id, label, required, children, error }) => (
  <div className="pf-group">
    <label className="pf-label" htmlFor={id}>
      {label} {required && <span className="pf-req">*</span>}
    </label>
    {children}
    {error && <span className="pf-error">{error}</span>}
  </div>
);

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function Placement() {
  const [formData, setFormData]     = useState(EMPTY_FORM);
  const [submitted, setSubmitted]   = useState(false);
  const [sending, setSending]       = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors]         = useState({});
  const [photoPreview, setPhotoPreview] = useState(null);
  const [currentStep, setCurrentStep]   = useState(1);
  const aadharInputRef = useRef(null);
  const [cursorPosition, setCursorPosition] = useState(null);

  /* ── field change ── */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  /* ── aadhar auto-format with cursor preservation ── */
  const handleAadhar = (e) => {
    const input = e.target;
    const currentValue = input.value;
    const cursorPos = input.selectionStart || 0;

    const digits = currentValue.replace(/\D/g, '');
    const limitedDigits = digits.slice(0, 12);

    let formatted = '';
    for (let i = 0; i < limitedDigits.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += limitedDigits[i];
    }

    const textBeforeCursor = currentValue.slice(0, cursorPos);
    const digitsBeforeCursor = (textBeforeCursor.match(/\d/g) || []).length;

    let digitCount = 0;
    let pos = 0;
    while (pos < formatted.length && digitCount < digitsBeforeCursor) {
      if (formatted[pos] !== ' ') digitCount++;
      pos++;
    }

    let newCursorPos = digitCount < digitsBeforeCursor ? formatted.length : pos;
    while (newCursorPos < formatted.length && formatted[newCursorPos] === ' ') {
      newCursorPos++;
    }

    setFormData(p => ({ ...p, aadhar: formatted }));
    if (errors.aadhar) setErrors(p => ({ ...p, aadhar: '' }));
    setCursorPosition(newCursorPos);
  };

  useEffect(() => {
    if (aadharInputRef.current && cursorPosition !== null) {
      const input = aadharInputRef.current;
      const pos = Math.min(cursorPosition, input.value.length);
      input.setSelectionRange(pos, pos);
      setCursorPosition(null);
    }
  }, [formData.aadhar, cursorPosition]);

  /* ── photo ── */
  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFormData(p => ({ ...p, photo: file }));
    const reader = new FileReader();
    reader.onloadend = () => setPhotoPreview(reader.result);
    reader.readAsDataURL(file);
  };

  /* ── per-step validation ── */
  const validateStep = (step) => {
    const e = {};
    if (step === 1) {
      if (!formData.name.trim())  e.name  = 'Full name is required';
      if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Valid email required';
      if (!formData.phone.trim()) e.phone = 'Phone number is required';
      if (!formData.gender)       e.gender = 'Please select gender';
      if (!formData.dob)          e.dob   = 'Date of birth is required';
    }
    if (step === 2) {
      if (!formData.aadhar.trim()) e.aadhar = 'Aadhar number is required';
      else if (!/^\d{12}$/.test(formData.aadhar.replace(/\s/g, ''))) e.aadhar = 'Must be 12 digits';
      if (!formData.permAddress.trim()) e.permAddress = 'Address is required';
    }
    if (step === 3) {
      if (!formData.qualification.trim()) e.qualification = 'Qualification is required';
      if (!formData.collegeName.trim())   e.collegeName   = 'College / University required';
    }
    // Step 4 has no required fields – role is optional
    return e;
  };

  const goNext = () => {
    const v = validateStep(currentStep);
    if (Object.keys(v).length) { setErrors(v); return; }
    setErrors({});
    setCurrentStep(s => s + 1);
  };

  const goBack = () => {
    setErrors({});
    setCurrentStep(s => s - 1);
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    // Guard: only submit when the user is actually on step 4
    if (currentStep !== 4) return;
    const v = validateStep(4);
    if (Object.keys(v).length) { setErrors(v); return; }

    setSending(true);
    setSubmitError('');

    try {
      // ── Step 1: Upload photo to ImgBB and get a public URL ──
      let photoUrl = '';
      if (formData.photo) {
        const imgbbKey = IMGBB_KEY;
        const imgFormData = new FormData();
        imgFormData.append('image', formData.photo);

        const imgRes = await fetch(
          `https://api.imgbb.com/1/upload?key=${imgbbKey}`,
          { method: 'POST', body: imgFormData }
        );
        const imgData = await imgRes.json();

        if (imgData.success) {
          photoUrl = imgData.data.url;
        } else {
          console.warn('ImgBB upload failed:', imgData);
          // Non-fatal — proceed without photo
        }
      }

      // ── Step 2: Send email via EmailJS with the hosted photo URL ──
      const now = new Date();
      const templateParams = {
        name:          formData.name,
        email:         formData.email,
        phone:         formData.phone,
        gender:        formData.gender,
        dob:           formData.dob,
        bloodGroup:    formData.bloodGroup || 'Not specified',
        aadhar:        formData.aadhar,
        permAddress:   formData.permAddress,
        qualification: formData.qualification,
        collegeName:   formData.collegeName,
        role:          formData.role || 'Not specified',
        photo:         photoUrl,
        time:          now.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
        message:       '',
      };

      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
      setSubmitted(true);
    } catch (err) {
      console.error('EmailJS error:', err);
      const msg = err?.text || err?.message || JSON.stringify(err);
      setSubmitError(`Send failed: ${msg}. Please try again or contact us directly.`);
    } finally {
      setSending(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData(EMPTY_FORM);
    setPhotoPreview(null);
    setErrors({});
    setSubmitError('');
    setSending(false);
    setCurrentStep(1);
  };

  return (
    <div className="placement-page">
      <Helmet>
        <title>Placement Registration | Octo Intra Solutions</title>
        <meta
          name="description"
          content="Register your profile with Octo Intra Solutions and get matched to the right job opportunities across India. Free for all candidates."
        />
        <meta
          name="keywords"
          content="job placement Bangalore, job registration India, find jobs, placement consultant, career opportunities, job seekers India"
        />
        <link rel="canonical" href="https://octointra.com/placement" />
        <meta property="og:title" content="Placement Registration | Octo Intra Solutions" />
        <meta
          property="og:description"
          content="Register your profile and get matched to jobs across India. Free, fast, and hassle-free placement support."
        />
        <meta property="og:url" content="https://octointra.com/placement" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ── HERO ── */}
      <div className="pl-hero">
        <div className="pl-hero__bg" aria-hidden="true" />
        <div className="pl-hero__container">
          <div className="section-eyebrow section-eyebrow--light">Placement Opportunity</div>
          <h1 className="pl-hero__title">
            Your Next Big Career<br />
            <span className="text-gradient-hero">Move Starts Here</span>
          </h1>
          <p className="pl-hero__desc">
            Register your profile and let our placement consultants match you with the
            right opportunities — fast, free, and hassle-free.
          </p>
          <div className="pl-hero__tabs">
            <button className="pl-hero__tab pl-hero__tab--active">
              👤 I'm a Job Seeker
            </button>
          </div>
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section className="pl-steps">
        <div className="pl-steps__container">
          <div className="section-header-center">
            <div className="section-eyebrow">How It Works</div>
            <h2 className="section-title">Your Journey to the <span className="text-teal">Right Role</span></h2>
            <p className="section-sub">Five simple steps from registration to your dream job offer.</p>
          </div>
          <div className="pl-steps__grid">
            {steps.map((s, i) => (
              <div key={s.step} className="step-card">
                <div className="step-card__num">{s.step}</div>
                <div className="step-card__icon">{s.icon}</div>
                <h3 className="step-card__title">{s.title}</h3>
                <p className="step-card__desc">{s.desc}</p>
                {i < steps.length - 1 && <div className="step-card__arrow" aria-hidden="true">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPLY FORM ── */}
      <section className="pl-apply" id="apply-form">
        <div className="pl-apply-wrap">

          {/* Left panel */}
          <div className="pl-apply-left">
            <div className="pl-apply-left__logo-wrap">
              <div className="pl-apply-left__icon">🚀</div>
            </div>
            <h2 className="pl-apply-left__title">Register Your Profile</h2>
            <p className="pl-apply-left__sub">
              Fill in your details across 4 quick steps. Our consultants will reach out
              within 24 hours with matched opportunities.
            </p>

            <ul className="pl-apply-left__perks">
              {[
                { icon: '🎯', text: 'Personalised role matching' },
                { icon: '📞', text: 'Dedicated consultant support' },
                { icon: '🆓', text: 'Completely free for candidates' },
                { icon: '🔒', text: 'Your data stays private' },
              ].map(p => (
                <li key={p.text} className="pl-apply-left__perk">
                  <span className="pl-apply-left__perk-icon">{p.icon}</span>
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>

            <div className="pl-apply-left__steps">
              {FORM_STEPS.map(fs => (
                <div
                  key={fs.id}
                  className={`pl-left-step${currentStep === fs.id ? ' active' : ''}${currentStep > fs.id ? ' done' : ''}`}
                >
                  <div className="pl-left-step__dot">
                    {currentStep > fs.id
                      ? <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                      : fs.icon
                    }
                  </div>
                  <span className="pl-left-step__label">{fs.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right – form card */}
          <div className="pl-apply-right">
            {submitted ? (
              <div className="pf-success">
                <div className="pf-success__anim">🎉</div>
                <h3>Application Submitted!</h3>
                <p>Our placement consultant will review your profile and contact you within <strong>24 business hours</strong>.</p>
                <div className="pf-success__meta">
                  <span>📧 {formData.email}</span>
                  <span>📞 {formData.phone}</span>
                </div>
                <button className="pf-success__btn" onClick={resetForm}>
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form noValidate className="pf-form">

                {/* Step progress bar */}
                <div className="pf-progress">
                  {FORM_STEPS.map((fs, i) => (
                    <Fragment key={fs.id}>
                      <div className={`pf-progress__step${currentStep === fs.id ? ' active' : ''}${currentStep > fs.id ? ' done' : ''}`}>
                        <div className="pf-progress__circle">
                          {currentStep > fs.id
                            ? <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                            : fs.id
                          }
                        </div>
                        <span className="pf-progress__label">{fs.label}</span>
                      </div>
                      {i < FORM_STEPS.length - 1 && (
                        <div className={`pf-progress__line${currentStep > fs.id ? ' done' : ''}`} />
                      )}
                    </Fragment>
                  ))}
                </div>

                {/* ── STEP 1: Personal ── */}
                {currentStep === 1 && (
                  <div className="pf-step">
                    <div className="pf-step__header">
                      <span className="pf-step__num">Step 1 of 4</span>
                      <h3 className="pf-step__title">Personal Information</h3>
                      <p className="pf-step__sub">Tell us a bit about yourself.</p>
                    </div>

                    <div className="pf-photo-upload">
                      <label className="pf-photo-circle" htmlFor="photo" title="Upload profile photo">
                        {photoPreview
                          ? <img src={photoPreview} alt="Preview" />
                          : <span className="pf-photo-icon">📷<br/><small>Photo</small></span>
                        }
                        <div className="pf-photo-badge">
                          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                          </svg>
                        </div>
                      </label>
                      <input id="photo" type="file" accept="image/jpeg,image/png" className="pf-photo-hidden" onChange={handlePhoto} />
                      <div className="pf-photo-meta">
                        <span className="pf-photo-title">Profile Photo</span>
                        <span className="pf-photo-hint">JPG or PNG · Max 2 MB</span>
                      </div>
                    </div>

                    <div className="pf-grid-2">
                      <Field id="name" label="Full Name" required error={errors.name}>
                        <input id="name" name="name" type="text"
                          className={`pf-input${errors.name ? ' err' : ''}`}
                          placeholder="Enter your full name"
                          value={formData.name} onChange={handleChange} />
                      </Field>
                      <Field id="email" label="Email Address" required error={errors.email}>
                        <input id="email" name="email" type="email"
                          className={`pf-input${errors.email ? ' err' : ''}`}
                          placeholder="you@email.com"
                          value={formData.email} onChange={handleChange} />
                      </Field>
                      <Field id="phone" label="Phone Number" required error={errors.phone}>
                        <input id="phone" name="phone" type="tel"
                          className={`pf-input${errors.phone ? ' err' : ''}`}
                          placeholder="+91 XXXXX XXXXX"
                          value={formData.phone} onChange={handleChange} />
                      </Field>
                      <Field id="gender" label="Gender" required error={errors.gender}>
                        <select id="gender" name="gender"
                          className={`pf-input pf-select${errors.gender ? ' err' : ''}`}
                          value={formData.gender} onChange={handleChange}>
                          <option value="">Select gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer-not">Prefer not to say</option>
                        </select>
                      </Field>
                      <Field id="dob" label="Date of Birth" required error={errors.dob}>
                        <input id="dob" name="dob" type="date"
                          className={`pf-input${errors.dob ? ' err' : ''}`}
                          value={formData.dob} onChange={handleChange} />
                      </Field>
                      <Field id="bloodGroup" label="Blood Group">
                        <select id="bloodGroup" name="bloodGroup"
                          className="pf-input pf-select"
                          value={formData.bloodGroup} onChange={handleChange}>
                          <option value="">Select blood group</option>
                          {BLOOD_GROUPS.map(bg => (
                            <option key={bg} value={bg}>{bg}</option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </div>
                )}

                {/* ── STEP 2: Identity ── */}
                {currentStep === 2 && (
                  <div className="pf-step">
                    <div className="pf-step__header">
                      <span className="pf-step__num">Step 2 of 4</span>
                      <h3 className="pf-step__title">Identity Verification</h3>
                      <p className="pf-step__sub">Your Aadhar details are kept strictly confidential.</p>
                    </div>
                    <Field id="aadhar" label="Aadhar Number" required error={errors.aadhar}>
                      <div className="pf-aadhar-wrap">
                        <span className="pf-aadhar-icon">🪪</span>
                        <input
                          ref={aadharInputRef}
                          id="aadhar"
                          name="aadhar"
                          type="text"
                          className={`pf-input pf-aadhar-input${errors.aadhar ? ' err' : ''}`}
                          placeholder="XXXX  XXXX  XXXX"
                          maxLength={14}
                          value={formData.aadhar}
                          onChange={handleAadhar}
                        />
                      </div>
                    </Field>
                 
                    <Field id="permAddress" label="Permanent Address" required error={errors.permAddress}>
                      <textarea id="permAddress" name="permAddress"
                        className={`pf-input pf-textarea${errors.permAddress ? ' err' : ''}`}
                        placeholder="Door No., Street, City, State, PIN Code"
                        rows="4"
                        value={formData.permAddress} onChange={handleChange} />
                    </Field>
                  </div>
                )}

                {/* ── STEP 3: Education ── */}
                {currentStep === 3 && (
                  <div className="pf-step">
                    <div className="pf-step__header">
                      <span className="pf-step__num">Step 3 of 4</span>
                      <h3 className="pf-step__title">Education Background</h3>
                      <p className="pf-step__sub">Help us understand your academic background.</p>
                    </div>
                    <div className="pf-grid-2">
                      <Field id="qualification" label="Highest Qualification" required error={errors.qualification}>
                        <select id="qualification" name="qualification"
                          className={`pf-input pf-select${errors.qualification ? ' err' : ''}`}
                          value={formData.qualification} onChange={handleChange}>
                          <option value="">Select qualification</option>
                          {QUALIFICATIONS.map(q => (
                            <option key={q.value} value={q.value}>{q.label}</option>
                          ))}
                        </select>
                      </Field>
                      <Field id="collegeName" label="College / University" required error={errors.collegeName}>
                        <input id="collegeName" name="collegeName" type="text"
                          className={`pf-input${errors.collegeName ? ' err' : ''}`}
                          placeholder="e.g. Anna University, VTU…"
                          value={formData.collegeName} onChange={handleChange} />
                      </Field>
                    </div>
                  </div>
                )}

                {/* ── STEP 4: Career ── */}
                {currentStep === 4 && (
                  <div className="pf-step">
                    <div className="pf-step__header">
                      <span className="pf-step__num">Step 4 of 4</span>
                      <h3 className="pf-step__title">Career Preferences</h3>
                      <p className="pf-step__sub">What kind of role are you looking for?</p>
                    </div>
                    <Field id="role" label="Desired Role / Industry">
                      <input id="role" name="role" type="text"
                        className="pf-input"
                        placeholder="e.g. Software Engineer, HR Manager, Sales Executive…"
                        value={formData.role} onChange={handleChange} />
                    </Field>
                    <div className="pf-review-card">
                      <h4>📋 Quick Review</h4>
                      <div className="pf-review-grid">
                        <span className="pf-review-key">Name</span>          <span className="pf-review-val">{formData.name || '—'}</span>
                        <span className="pf-review-key">Email</span>         <span className="pf-review-val">{formData.email || '—'}</span>
                        <span className="pf-review-key">Phone</span>         <span className="pf-review-val">{formData.phone || '—'}</span>
                        <span className="pf-review-key">Qualification</span> <span className="pf-review-val">{formData.qualification || '—'}</span>
                        <span className="pf-review-key">College</span>       <span className="pf-review-val">{formData.collegeName || '—'}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation buttons */}
                <div className="pf-nav">
                  {currentStep > 1 && (
                    <button type="button" className="pf-btn-back" onClick={goBack} disabled={sending}>
                      ← Back
                    </button>
                  )}
                  {currentStep < 4 ? (
                    <button type="button" className="pf-btn-next" onClick={goNext}>
                      Continue →
                    </button>
                  ) : (
                    <button type="button" className="pf-btn-submit" onClick={handleSubmit} disabled={sending}>
                      {sending ? (
                        <>Submitting…</>
                      ) : (
                        <>
                          Submit Application
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                        </>
                      )}
                    </button>
                  )}
                </div>
                {submitError && (
                  <p className="pf-submit-error">{submitError}</p>
                )}

              </form>
            )}
          </div>

        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="pl-bottom-cta">
        <div className="pl-bottom-cta__container">
          <h2>Not Sure Where to Start?</h2>
          <p>Our consultants are happy to guide you at every step of your job search.</p>
          <div className="pl-bottom-cta__actions">
            <a href="tel:+919876543210" className="btn-cta-solid">
              📞 Call Us Now
            </a>
            <a href="mailto:octointrasolutionspvtltd.com" className="btn-cta-border">
              ✉️ Email Us
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}