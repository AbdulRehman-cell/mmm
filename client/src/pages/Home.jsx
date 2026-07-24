import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const [departments, setDepartments] = useState([]);
  const [loadingDepts, setLoadingDepts] = useState(true);
  const [errorDepts, setErrorDepts] = useState(null);

  // Testimonials (static, since API doesn't have a model)
  const testimonials = [
    {
      name: "Sana Ahmad",
      role: "Software Engineer, Google",
      text:
        "GIKI gave me the confidence and skills to pursue my dream career. The faculty encouraged curiosity, and the campus was alive with innovative ideas.",
      avatar: "https://i.pravatar.cc/300?img=1",
    },
    {
      name: "Farhan Malik",
      role: "MSc Student, MIT",
      text:
        "My four years at GIKI were truly transformative. World-class labs, vibrant student life, and strong mentorship helped me shape my future in research.",
      avatar: "https://i.pravatar.cc/300?img=2",
    },
    {
      name: "Ayesha Tariq",
      role: "Founder, TechLaunch",
      text:
        "Entrepreneurship thrives at GIKI. The collaborative environment made it easy to launch projects and connect with industry leaders.",
      avatar: "https://i.pravatar.cc/300?img=3",
    },
    {
      name: "Bilal Usman",
      role: "PhD Student, ETH Zurich",
      text:
        "GIKI’s rigorous academic programs and focus on practical learning prepared me for challenges at the world's best universities.",
      avatar: "https://i.pravatar.cc/300?img=4",
    },
  ];

  // Stats for the band
  const stats = [
    {
      label: "Departments",
      value: departments.length > 0 ? departments.length : "12",
    },
    {
      label: "Faculty Members",
      value: "110+",
    },
    {
      label: "Alumni Worldwide",
      value: "10,000+",
    },
    {
      label: "Acre Campus",
      value: "35+",
    },
    {
      label: "Student Clubs",
      value: "20+",
    },
  ];

  // Features highlight
  const features = [
    {
      icon: (
        <svg
          className="feature-icon"
          width="48"
          height="48"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <g>
            <rect
              x="9"
              y="24"
              width="30"
              height="14"
              rx="3"
              fill="#0072CE"
              opacity="0.12"
            />
            <rect
              x="9"
              y="10"
              width="30"
              height="14"
              rx="3"
              fill="#0072CE"
            />
            <rect
              x="18"
              y="2"
              width="12"
              height="6"
              rx="2"
              fill="#25D366"
            />
          </g>
        </svg>
      ),
      title: "Smart Labs",
      desc:
        "State-of-the-art labs for robotics, computing, physics, and chemistry nurture hands-on innovation."
    },
    {
      icon: (
        <svg
          className="feature-icon"
          width="48"
          height="48"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="21" fill="#FDBE34" opacity="0.18" />
          <path
            d="M24 7v14l10 6"
            stroke="#0072CE"
            strokeWidth="4"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      ),
      title: "Scholarships",
      desc:
        "Merit-based and need-based scholarships enable talented students from all backgrounds to thrive."
    },
    {
      icon: (
        <svg
          className="feature-icon"
          width="48"
          height="48"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <polygon
            points="12,6 36,6 43,24 24,42 5,24"
            fill="#25D366"
            opacity="0.27"
          />
          <circle cx="24" cy="24" r="9" fill="#0072CE" />
        </svg>
      ),
      title: "Vibrant Campus",
      desc:
        "From sports to tech societies, our campus fosters holistic development and lifelong friendships."
    },
  ];

  // Steps for "How it works"
  const steps = [
    {
      step: "Apply Online",
      icon: (
        <span className="step-num" aria-label="Step 1">
          1
        </span>
      ),
      desc:
        "Easily start your application on our digital portal. Upload credentials and choose your department preferences.",
    },
    {
      step: "Admissions Test",
      icon: (
        <span className="step-num" aria-label="Step 2">
          2
        </span>
      ),
      desc:
        "Take the GIKI entry test designed to showcase your academic strengths and analytical skills.",
    },
    {
      step: "Join GIKI",
      icon: (
        <span className="step-num" aria-label="Step 3">
          3
        </span>
      ),
      desc:
        "Once selected, get ready for an orientation and embark on your journey to excellence!",
    },
  ];

  // Campus life gallery (loremflickr)
  const galleryItems = [
    {
      src: "https://loremflickr.com/600/400/campus,college?lock=11",
      alt: "GIKI campus aerial view",
    },
    {
      src: "https://loremflickr.com/600/400/laboratory,student?lock=12",
      alt: "Students in engineering laboratory",
    },
    {
      src: "https://loremflickr.com/600/400/library,study?lock=13",
      alt: "Library reading hall",
    },
    {
      src: "https://loremflickr.com/600/400/sports,football?lock=14",
      alt: "Football match at GIKI stadium",
    },
    {
      src: "https://loremflickr.com/600/400/music,festivals?lock=15",
      alt: "Annual cultural festival",
    },
    {
      src: "https://loremflickr.com/600/400/code,computing?lock=16",
      alt: "Coding hackathon in progress",
    },
  ];

  // YouTube embed (campus overview)
  const youtubeId = "mQbwnRdjyNs"; // Real campus tour video or similar

  // Load departments
  useEffect(() => {
    async function fetchDepts() {
      try {
        setLoadingDepts(true);
        const res = await axios.get("/api/departments");
        setDepartments(Array.isArray(res.data) ? res.data : []);
        setErrorDepts(null);
      } catch (err) {
        setErrorDepts("Unable to load departments");
      } finally {
        setLoadingDepts(false);
      }
    }
    fetchDepts();
  }, []);

  // Animate sections on scroll (minimal, safe for this file)
  useEffect(() => {
    const revealOnScroll = () => {
      document.querySelectorAll('.section-scroll-reveal').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
          el.classList.add('revealed');
        }
      });
    };
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);
    return () => window.removeEventListener('scroll', revealOnScroll);
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        {/* Hero Background */}
        <img
          className="hero-bg"
          src="https://loremflickr.com/1600/900/university,engineering,giki?lock=99"
          width={1600}
          height={900}
          alt="GIKI university hero"
          loading="eager"
        />
        {/* Angular overlays, kinetic SVG */}
        <svg
          className="hero-angles-svg"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 250,
            pointerEvents: "none",
          }}
          viewBox="0 0 1600 250"
          aria-hidden="true"
        >
          <polygon
            points="0,0 1600,0 1600,90 0,250"
            fill="rgba(0,114,206,0.07)"
          />
          <polygon
            points="1200,0 1600,0 1600,200 1200,250"
            fill="rgba(37,211,102,0.12)"
          />
          <polyline
            points="0,70 1600,70"
            stroke="rgba(253,190,52,0.27)"
            strokeWidth="6"
            strokeDasharray="36 32"
          />
        </svg>
        <div className="container">
          <span className="eyebrow">Welcome to GIKI</span>
          <h1>
            Redefining <span className="gradient-text">Engineering</span> Education
          </h1>
          <p className="hero-subtitle">
            GIKI is Pakistan's premier university for science, engineering, and technology—where curiosity meets creativity, and innovation drives tomorrow’s leaders.
          </p>
          <div className="hero-actions">
            <Link to="/departments" className="btn btn-primary">
              Explore Departments
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Apply Now
            </Link>
          </div>
        </div>
      </section>

      {/* STATISTICS BAND */}
      <section className="section section-scroll-reveal stats-band">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">At a Glance</span>
            <h2>Our Impact & Achievements</h2>
            <p>
              GIKI stands as a beacon of academic excellence, innovation, and a thriving student community.
            </p>
          </div>
          <div className="stats">
            {stats.map((stat, i) => (
              <div className="stat" key={stat.label}>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="section section-scroll-reveal">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why GIKI?</span>
            <h2>Features That Set Us Apart</h2>
            <p>
              GIKI’s campus offers unique resources, programs, and opportunities that empower students to excel beyond boundaries.
            </p>
          </div>
          <div className="grid-3">
            {features.map((feature, i) => (
              <div className="feature-card" key={feature.title}>
                {feature.icon}
                <h3>{feature.title}</h3>
                <p>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS: ADMISSION STEPS */}
      <section className="section section-scroll-reveal">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Admissions</span>
            <h2>How to Join GIKI</h2>
            <p>
              Your pathway to excellence starts with our seamless admissions process.
            </p>
          </div>
          <div className="grid-3">
            {steps.map((step, idx) => (
              <div className="step" key={step.step}>
                {step.icon}
                <h3>{step.step}</h3>
                <p>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEPARTMENTS SHOWCASE */}
      <section className="section section-scroll-reveal">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Academic Excellence</span>
            <h2>Offered Departments</h2>
            <p>
              Discover our diverse range of departments, each led by visionary educators and renowned scientists.
            </p>
          </div>
          {loadingDepts ? (
            <div className="grid-3">
              {[0, 1, 2].map(i => (
                <div className="card" key={i}>
                  <div className="department-card-skeleton skeleton" style={{ height: 120 }}></div>
                </div>
              ))}
            </div>
          ) : errorDepts ? (
            <div className="section-error">
              <span className="badge">{errorDepts}</span>
            </div>
          ) : departments?.length > 0 ? (
            <div className="grid-3">
              {departments.slice(0, 6).map((dept, idx) => (
                <div className="card department-card" key={dept._id || idx}>
                  <img
                    src={`https://loremflickr.com/380/210/${encodeURIComponent(dept.name)},education?lock=${20 + idx}`}
                    alt={`${dept.name} department`}
                    width={380}
                    height={210}
                    className="department-card-img"
                    style={{ objectFit: "cover", borderRadius: "12px 12px 0 0" }}
                  />
                  <div className="department-card-content">
                    <h3>{dept.name ?? "Department"}</h3>
                    <span className="pill">{dept.head ?? "Head Unknown"}</span>
                    <p>
                      {(dept.description || "").slice(0, 80)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid-3">
              {/* Fallback, show static departments */}
              {[
                { name: "Electrical Engineering", head: "Dr. Adeel Khalid", description: "Cutting-edge electronics, control systems, and embedded software." },
                { name: "Mechanical Engineering", head: "Dr. Farhat Abbas", description: "Robotics, design, and manufacturing with a strong practical focus." },
                { name: "Computer Science", head: "Prof. Sara Qureshi", description: "Algorithms, AI, big data, and software engineering." },
              ].map((dept, idx) => (
                <div className="card department-card" key={`static-${idx}`}>
                  <img
                    src={`https://loremflickr.com/380/210/${encodeURIComponent(dept.name)},education?lock=${30 + idx}`}
                    alt={`${dept.name} department`}
                    width={380}
                    height={210}
                    className="department-card-img"
                    style={{ objectFit: "cover", borderRadius: "12px 12px 0 0" }}
                  />
                  <div className="department-card-content">
                    <h3>{dept.name}</h3>
                    <span className="pill">{dept.head}</span>
                    <p>
                      {(dept.description || "").slice(0, 80)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CAMPUS LIFE SHOWCASE / GALLERY */}
      <section className="section section-scroll-reveal">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Campus Life</span>
            <h2>Experience GIKI Beyond the Classroom</h2>
            <p>
              A vibrant, dynamic campus where academic rigor blends seamlessly with student creativity and well-being.
            </p>
          </div>
          <div className="grid-3 gallery-grid">
            {galleryItems.map((item, idx) => (
              <div className="card gallery-card" key={item.src}>
                <img
                  src={item.src}
                  alt={item.alt}
                  width={600}
                  height={400}
                  className="gallery-img"
                  style={{ objectFit: "cover", borderRadius: "18px" }}
                  loading={idx < 4 ? "eager" : "lazy"}
                />
                <div className="gallery-card-desc">
                  <p>
                    {item.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {/* Video embed */}
          <div className="video-embed" style={{ marginTop: 32 }}>
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}`}
              width="720"
              height="405"
              title="GIKI campus overview video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                borderRadius: "18px",
                border: "2px solid var(--border)"
              }}
            ></iframe>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS GRID */}
      <section className="section section-scroll-reveal">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Student Voices</span>
            <h2>What Our Alumni Say</h2>
            <p>
              Hear from graduates who went on to change the world with the values and rigor instilled at GIKI.
            </p>
          </div>
          <div className="grid-2 testimonial-grid">
            {testimonials.map((t, i) => (
              <div className="testimonial-card" key={t.name}>
                <img
                  src={t.avatar}
                  alt={t.name + " avatar"}
                  width={72}
                  height={72}
                  className="testimonial-avatar"
                  style={{ borderRadius: "50%", objectFit: "cover" }}
                />
                <blockquote>
                  <p>{t.text}</p>
                </blockquote>
                <div className="testimonial-meta">
                  <span className="testimonial-name">{t.name}</span>{" "}
                  <span className="testimonial-role">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-scroll-reveal">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="grid-2 faq-grid">
            <div className="card faq-card">
              <h3>What is GIKI’s admissions deadline?</h3>
              <p>
                Each year's deadline is posted on our website, typically in June. Check <a href="/contact">Contact</a> for exact dates.
              </p>
            </div>
            <div className="card faq-card">
              <h3>Does GIKI offer scholarships?</h3>
              <p>
                Yes, both merit-based and need-based scholarships are available for admitted students.
              </p>
            </div>
            <div className="card faq-card">
              <h3>What student clubs can I join?</h3>
              <p>
                Robotics, Debate, Environmental, Music, Programming, and 15+ others foster skills and friendships.
              </p>
            </div>
            <div className="card faq-card">
              <h3>Is hostel accommodation available?</h3>
              <p>
                Yes, well-furnished hostels are provided for all students with modern amenities and beautiful surroundings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section section-scroll-reveal final-cta-section" style={{ background: "var(--surface-2)" }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Ready to Begin?</span>
            <h2>
              Join <span className="gradient-text">GIKI’s</span> Community of Innovators
            </h2>
            <p>
              Your journey to academic excellence and personal growth starts here—explore our programs or contact us to begin.
            </p>
          </div>
          <div className="final-cta-actions">
            <Link to="/departments" className="btn btn-primary">
              Browse Departments
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Ask Admissions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}