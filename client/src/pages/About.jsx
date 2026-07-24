import { useState, useEffect } from "react";
import axios from "axios";

export default function About() {
  // Load staff highlights from API? For now, showcase three key staff — static, but styled as real cards
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Could be API call, here just fake data for staff highlight (to match brief — this is *not* CRUD)
    setTimeout(() => {
      setStaff([
        {
          name: "Dr. Farhan M. Khan",
          title: "Rector",
          bio:
            "Leading GIKI's vision with transformative leadership, Dr. Khan blends academic excellence with innovation, spearheading new collaborations and research.",
          img: "https://i.pravatar.cc/300?img=13"
        },
        {
          name: "Prof. Sanaullah Shah",
          title: "Dean, Faculty of Engineering Sciences",
          bio:
            "With over 30 years at GIKI, Prof. Shah inspires a culture of inquiry in engineering, championing student research and fostering industry partnerships.",
          img: "https://i.pravatar.cc/300?img=17"
        },
        {
          name: "Dr. Sumaira Fatima",
          title: "Director, Student Affairs",
          bio:
            "Dr. Fatima advocates for holistic student development, managing campus life and student engagement to ensure a vibrant intellectual environment.",
          img: "https://i.pravatar.cc/300?img=28"
        }
      ]);
      setLoading(false);
    }, 1300);
  }, []);

  return (
    <>
      {/* Page hero */}
      <section className="hero about-hero">
        <img
          className="hero-bg"
          src="https://loremflickr.com/1600/900/university,giki,scholarship?lock=82"
          alt="GIKI prestigious campus backdrop"
          width={1600}
          height={900}
        />
        <div className="container">
          <span className="eyebrow">About GIKI</span>
          <h1>
            Scholarly Excellence <span className="gradient-text">Driven by Innovation</span>
          </h1>
          <p className="hero-subtitle">
            Charting an ambitious path for world-class education, research, and leadership in science and technology.
          </p>
        </div>
        {/* Hero kinetic SVG motif (Angular geometry + lines) */}
        <svg
          className="hero-motif"
          width="440"
          height="140"
          viewBox="0 0 440 140"
          fill="none"
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            pointerEvents: "none"
          }}
        >
          <polygon
            points="320,0 440,60 440,140 370,140"
            fill="rgba(0,114,206,0.15)"
          />
          <polyline
            points="380,10 420,80 370,140"
            stroke="#25D366"
            strokeWidth="2.5"
            strokeDasharray="14 3"
            style={{ filter: "drop-shadow(0 4px 12px #0072ce55)" }}
          />
        </svg>
      </section>

      {/* GIKI Mission section */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Mission</span>
            <h2>
              Advancing <span className="gradient-text">Knowledge</span> for a Progressive Society
            </h2>
            <p>
              GIKI's mission is to cultivate visionary leaders, empower transformative research,
              and inspire rigorous scholarship in science and engineering. We nurture minds to
              tackle global challenges, fueled by a dedication to ethics, innovation, and society's betterment.
            </p>
          </div>
          <div className="grid-3" style={{ marginTop: 44 }}>
            <div className="feature-card">
              <div className="feature-icon" aria-label="Innovation icon">
                <svg width="44" height="44" fill="none">
                  <rect width="44" height="44" rx="12" fill="#0072CE" opacity="0.15"/>
                  <path d="M22 13v18M32 22H12" stroke="#25D366" strokeWidth="2.2" strokeLinecap="round"/>
                </svg>
              </div>
              <h3>Innovative Teaching</h3>
              <p>
                Hands-on learning, interdisciplinary teams, and mentorship from pioneering faculty drive students to create novel solutions and technologies.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" aria-label="Research icon">
                <svg width="44" height="44" fill="none">
                  <rect width="44" height="44" rx="12" fill="#FDBE34" opacity="0.18"/>
                  <path d="M26 16l6 6-10 10-6-6 10-10z" stroke="#0072CE" strokeWidth="2.2" strokeLinecap="round"/>
                </svg>
              </div>
              <h3>Groundbreaking Research</h3>
              <p>
                Leading edge research centers foster discovery in materials science, artificial intelligence, energy, and sustainable development—all with global impact.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" aria-label="Leadership icon">
                <svg width="44" height="44" fill="none">
                  <rect width="44" height="44" rx="12" fill="#25D366" opacity="0.15"/>
                  <path d="M22 10l7.5 19h-15L22 10z" stroke="#0072CE" strokeWidth="2.2" strokeLinecap="round"/>
                </svg>
              </div>
              <h3>Ethical Leadership</h3>
              <p>
                GIKI graduates exemplify integrity, responsibility, and service—championing ethical solutions that advance industry and society alike.
              </p>
            </div>
          </div>
        </div>
        {/* Diagonal motif for section transition */}
        <svg
          className="section-divider"
          style={{
            display: "block",
            width: "100%",
            height: 54,
            marginTop: 48
          }}
          viewBox="0 0 1920 54"
          fill="none"
        >
          <polygon points="0,54 1920,12 1920,54" fill="#FDBE34" opacity="0.18" />
        </svg>
      </section>

      {/* GIKI History & Academic Excellence section */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">History & Legacy</span>
            <h2>
              <span className="gradient-text">Three Decades</span> of Academic Distinction
            </h2>
            <p>
              Founded in 1993, the Ghulam Ishaq Khan Institute has grown into Pakistan's premier science & engineering university, renowned for its rigorous curricula, research excellence, and vibrant campus life.
            </p>
          </div>
          <div className="stats" style={{ marginTop: 30 }}>
            <div className="stat">
              <span className="stat-value">30+</span>
              <span className="stat-label">Years of Excellence</span>
            </div>
            <div className="stat">
              <span className="stat-value">90%</span>
              <span className="stat-label">Graduates in Strategic Industries</span>
            </div>
            <div className="stat">
              <span className="stat-value">120+</span>
              <span className="stat-label">Faculty Members</span>
            </div>
            <div className="stat">
              <span className="stat-value">3,500+</span>
              <span className="stat-label">Current Students</span>
            </div>
          </div>
          <div className="grid-2" style={{ marginTop: 48 }}>
            <div>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}>
                A Legacy of Excellence
              </h3>
              <p>
                GIKI boasts a distinguished alumni network shaping global industries—from technology and engineering to policy and entrepreneurship. Alumni frequently return to mentor current scholars and foster a tradition of lifelong learning.
              </p>
              <div>
                <a
                  className="btn btn-primary"
                  href="https://giki.edu.pk/about/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Learn More at GIKI
                </a>
              </div>
            </div>
            <div>
              <img
                src="https://loremflickr.com/700/420/graduation,giki,campus?lock=31"
                alt="GIKI graduating class in convocation regalia"
                width={700}
                height={420}
                style={{
                  borderRadius: "22px",
                  objectFit: "cover",
                  boxShadow: "0 8px 40px rgba(54, 78, 148, 0.18)"
                }}
              />
            </div>
          </div>
        </div>
        {/* Angular accent dots/lines for motion */}
        <svg
          className="section-motif"
          width="340"
          height="44"
          viewBox="0 0 340 44"
          fill="none"
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            pointerEvents: "none"
          }}
        >
          <circle cx="28" cy="22" r="10" fill="#25D366" opacity="0.11" />
          <rect x="0" y="10" width="320" height="4" fill="#0072CE" opacity="0.09" />
        </svg>
      </section>

      {/* Staff Highlights section */}
      <section className="section" style={{ minHeight: 420 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Meet Our Leaders</span>
            <h2>
              Academic <span className="gradient-text">Visionaries</span>
            </h2>
            <p>
              GIKI's faculty and leadership form the backbone of our academic excellence. Passionate about nurturing talent and pioneering new knowledge, our staff inspire the next generation.
            </p>
          </div>
          {/* Staff grid */}
          <div className="grid-3" style={{ marginTop: 40 }}>
            {loading ? (
              <>
                <div className="card skeleton" style={{ height: 220 }}></div>
                <div className="card skeleton" style={{ height: 220 }}></div>
                <div className="card skeleton" style={{ height: 220 }}></div>
              </>
            ) : (
              staff.map((member, idx) => (
                <div className="card staff-card" key={idx}>
                  <img
                    src={member.img}
                    alt={`Portrait of ${member.name}`}
                    width={88}
                    height={88}
                    style={{
                      borderRadius: "50%",
                      objectFit: "cover",
                      marginBottom: "18px",
                      border: "3px solid #0072CE"
                    }}
                  />
                  <h3>{member.name}</h3>
                  <span className="badge" style={{ background: "#FDBE34", color: "#223047" }}>
                    {member.title}
                  </span>
                  <p style={{ marginTop: "12px", color: "var(--muted)" }}>
                    {(member.bio || '').slice(0, 120)}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
        {/* Section diagonal cut accent */}
        <svg
          className="section-divider"
          style={{
            display: "block",
            width: "100%",
            height: 44,
            marginTop: 56
          }}
          viewBox="0 0 1920 44"
          fill="none"
        >
          <polygon points="0,44 1920,18 1920,44" fill="#0072CE" opacity="0.13" />
        </svg>
      </section>
    </>
  );
}