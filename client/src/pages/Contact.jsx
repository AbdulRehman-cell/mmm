import { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Ref for the success scroll
  const successRef = useRef(null);

  // Focus the success message on submit
  useEffect(() => {
    if (successMsg && successRef.current) {
      successRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [successMsg]);

  // Form validation
  function validate(form) {
    const errors = {};
    if (!form.name.trim()) errors.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errors.email = "Please enter a valid email address.";
    if (!form.subject.trim()) errors.subject = "Subject is required.";
    if (!form.message.trim() || form.message.length < 10)
      errors.message = "Message should be at least 10 characters.";
    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});
    setSuccessMsg("");
    setErrorMsg("");
    const v = validate(form);
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }
    setSubmitting(true);
    try {
      await axios.post("/api/contactmessages", form);
      setSuccessMsg(
        "Thank you for reaching out! Your message has been received by GIKI's administration."
      );
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setErrorMsg(
        "There was an error submitting your message. Please try again or contact us directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  // Animate dots behind the hero using SVG
  const AnimatedHeroSVG = (
    <svg
      aria-hidden="true"
      width="100%"
      height="320"
      viewBox="0 0 1200 320"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 0,
        width: "100%",
        height: "320px",
        display: "block",
      }}
    >
      <defs>
        <linearGradient id="giki_lines" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#0072CE" stopOpacity="0.84" />
          <stop stopColor="#25D366" stopOpacity="0.49" />
        </linearGradient>
      </defs>
      <path
        d="
        M120 10 Q230 55 360 22 
        Q490 2 600 60 
        Q720 120 860 42 
        Q990 14 1120 80"
        stroke="url(#giki_lines)"
        strokeWidth="6"
        fill="none"
        strokeDasharray="30,15"
        opacity="0.48"
      />
      <circle cx="320" cy="80" r="16" fill="#FDBE34" opacity="0.56" />
      <circle cx="950" cy="120" r="22" fill="#0072CE" opacity="0.37" />
      <circle cx="730" cy="230" r="12" fill="#25D366" opacity="0.48" />
      <rect
        x="1080"
        y="180"
        width="44"
        height="44"
        fill="#223047"
        opacity="0.19"
        transform="rotate(16 1102 202)"
        rx="9"
      />
    </svg>
  );

  return (
    <>
      <section className="hero compact-hero" style={{ position: "relative", overflow: "hidden", minHeight: "340px" }}>
        {AnimatedHeroSVG}
        <div className="container">
          <span className="eyebrow" style={{ position: "relative", zIndex: 1 }}>
            Get In Touch
          </span>
          <h1 style={{ position: "relative", zIndex: 1 }}>
            Contact <span className="gradient-text">GIKI</span>
          </h1>
          <p className="hero-subtitle" style={{position: "relative", zIndex: 1}}>
            We’re here to help: connect directly with our Admissions and University Staff.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section" style={{ background: "var(--surface-2)", borderTop: "0px", position: "relative" }}>
        <div className="container">
          <div className="section-head">
            <h2>Send Us a Message</h2>
            <p>
              Prospective students, parents, and partners — fill out the form and our administration will respond promptly. Your questions matter!
            </p>
          </div>
          {/* Form */}
          <div className="grid-2" style={{ alignItems: "stretch" }}>
            <div>
              <form className="feature-card contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="name">Full Name <span className="badge">Required</span></label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Your Name"
                    autoComplete="name"
                    disabled={submitting}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <div className="form-feedback error">{errors.name}</div>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email <span className="badge">Required</span></label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="you@email.com"
                    autoComplete="email"
                    disabled={submitting}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <div className="form-feedback error">{errors.email}</div>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject <span className="badge">Required</span></label>
                  <input
                    id="subject"
                    type="text"
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    placeholder="Subject"
                    disabled={submitting}
                    aria-invalid={!!errors.subject}
                  />
                  {errors.subject && (
                    <div className="form-feedback error">{errors.subject}</div>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message <span className="badge">Required</span></label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Type your message..."
                    disabled={submitting}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <div className="form-feedback error">{errors.message}</div>
                  )}
                </div>
                <div style={{ marginTop: "2rem" }}>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <span>
                        <span className="spinner" /> Sending...
                      </span>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </div>
                {successMsg && (
                  <div
                    ref={successRef}
                    className="form-feedback success"
                    tabIndex={-1}
                    style={{
                      marginTop: "1.2rem",
                      fontWeight: 600,
                      color: "var(--accent)",
                    }}
                  >
                    {successMsg}
                  </div>
                )}
                {errorMsg && (
                  <div
                    className="form-feedback error"
                    style={{
                      marginTop: "1rem",
                      fontWeight: 600,
                    }}
                  >
                    {errorMsg}
                  </div>
                )}
              </form>
            </div>
            {/* Contact Details Card */}
            <div>
              <div className="feature-card" style={{ minHeight: 390 }}>
                <div className="feature-icon" style={{ background: "var(--primary)", color: "white" }}>
                  <svg fill="none" stroke="currentColor" strokeWidth="1.7" width="38" height="38" viewBox="0 0 38 38">
                    <path d="M6.5 11.5V9a3 3 0 0 1 3-3h19a3 3 0 0 1 3 3v2.5m-25 0v17a3 3 0 0 0 3 3h19a3 3 0 0 0 3-3v-17m-25 0l12.5 8.5 12.5-8.5" />
                  </svg>
                </div>
                <h3 style={{ marginBottom: ".7em" }}>University Admin</h3>
                <p style={{ color: "var(--muted)" }}>
                  Prefer email? Reach us directly at:
                </p>
                <p style={{ fontWeight: 700 }}>
                  <a href="mailto:admissions@giki.edu.pk" style={{ color: "var(--primary)" }}>
                    admissions@giki.edu.pk
                  </a>
                </p>
                <div className="stats" style={{ marginTop: "2em" }}>
                  <div>
                    <span className="stat-value">Mon–Fri</span>
                    <span className="stat-label">9am–5pm PKT</span>
                  </div>
                  <div>
                    <span className="stat-value">+92 938 271858</span>
                    <span className="stat-label">Official Line</span>
                  </div>
                </div>
                <div style={{ marginTop: "1.2em" }}>
                  <span className="pill">Admissions Office</span>
                </div>
                <div style={{ marginTop: "1.2em" }}>
                  <span className="tag">Khyber Pakhtunkhwa, Pakistan</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Angular accent sweep at section bottom */}
        <svg width="100%" height="52" viewBox="0 0 1200 52" fill="none" style={{position:'absolute',bottom:-1,left:0}}>
          <path d="M0 0 L1200 0 L1200 32 Q800 52 0 32 Z" fill="#FDBE34" opacity="0.14" />
        </svg>
      </section>

      {/* Map & How To Visit */}
      <section className="section" style={{ background: "var(--surface)" }}>
        <div className="container">
          <div className="section-head">
            <h2>Visit GIKI Campus</h2>
            <p>
              See GIKI for yourself! We're located among scenic hills near Topi, Khyber Pakhtunkhwa. Schedule a guided tour or attend our Admission Open House.
            </p>
          </div>
          <div className="grid-2">
            <div>
              <div className="feature-card">
                <h3>Campus Location</h3>
                <p>
                  <span className="gradient-text" style={{ fontWeight: 600 }}>GIK Institute</span><br/>
                  Topi, Swabi District,<br/>
                  Khyber Pakhtunkhwa, Pakistan<br/>
                  <span style={{ color: "var(--muted)" }}>
                    Postal: 23640
                  </span>
                </p>
                <iframe
                  className="map-embed"
                  title="GIKI Campus Location"
                  src="https://maps.google.com/maps?q=GIKI+Institute,+Topi,+Pakistan&output=embed"
                  width="100%"
                  height="220"
                  style={{ borderRadius: "13px", border: "1.2px solid var(--border)", boxShadow: "0 7px 18px 0 rgba(0,0,0,0.08)" }}
                  loading="lazy"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            <div>
              <div className="feature-card">
                <h3>How To Visit</h3>
                <div className="steps">
                  <div className="step">
                    <div className="step-num">1</div>
                    <div>
                      <strong>Book a Tour:</strong> Contact us via email or phone to schedule a date.
                    </div>
                  </div>
                  <div className="step">
                    <div className="step-num">2</div>
                    <div>
                      <strong>Arrival:</strong> Use your confirmation email to pass entry security at the Main Gate.
                    </div>
                  </div>
                  <div className="step">
                    <div className="step-num">3</div>
                    <div>
                      <strong>Explore:</strong> A university ambassador will guide you through labs, facilities, and our innovative campus life.
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: "1.7em" }}>
                  <span className="pill">Guided Tours</span>
                  <span className="pill" style={{ marginLeft: "0.7em" }}>Open House Events</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Angular diagonal svg accent bottom */}
        <svg width="100%" height="52" viewBox="0 0 1200 52" fill="none" style={{position:'absolute',bottom:-1,left:0}}>
          <path d="M0 0 L1200 0 L1200 36 Q600 52 0 36 Z" fill="#0072CE" opacity="0.16" />
        </svg>
      </section>

      {/* Social Proof / Testimonial Section */}
      <section className="section" style={{ background: "var(--surface-2)" }}>
        <div className="container">
          <div className="section-head">
            <h2>What Students Say</h2>
            <p>
              Hear from current students and alumni about their experiences connecting with GIKI’s community.
            </p>
          </div>
          <div className="grid-3">
            <div className="testimonial-card">
              <img
                src="https://i.pravatar.cc/300?img=37"
                width={62}
                height={62}
                className="testimonial-avatar"
                alt="Student Adil's avatar"
                style={{ borderRadius: "100%", objectFit: "cover", marginBottom: ".2em" }}
              />
              <div className="testimonial-quote">
                “The admissions team answered all my queries, making the process smooth and welcoming. GIKI’s staff truly lives the spirit of innovation!”
              </div>
              <div className="testimonial-meta">
                <span className="gradient-text" style={{ fontWeight: 700 }}>Adil Khan</span>, BSc Engineering
              </div>
            </div>
            <div className="testimonial-card">
              <img
                src="https://i.pravatar.cc/300?img=47"
                width={62}
                height={62}
                className="testimonial-avatar"
                alt="Alumni Fariha's avatar"
                style={{ borderRadius: "100%", objectFit: "cover", marginBottom: ".2em" }}
              />
              <div className="testimonial-quote">
                “Contacting GIKI was easy; I received a detailed reply in under 24 hours. The admissions experience reflects the university’s high standards.”
              </div>
              <div className="testimonial-meta">
                <span className="gradient-text" style={{ fontWeight: 700 }}>Fariha Zeeshan</span>, Alumni, Data Science
              </div>
            </div>
            <div className="testimonial-card">
              <img
                src="https://i.pravatar.cc/300?img=6"
                width={62}
                height={62}
                className="testimonial-avatar"
                alt="Student Omar's avatar"
                style={{ borderRadius: "100%", objectFit: "cover", marginBottom: ".2em" }}
              />
              <div className="testimonial-quote">
                “The admissions office was friendly and knowledgeable. The campus is stunning — I highly recommend visiting in person!”
              </div>
              <div className="testimonial-meta">
                <span className="gradient-text" style={{ fontWeight: 700 }}>Omar Farooq</span>, Mechanical Engineering
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}