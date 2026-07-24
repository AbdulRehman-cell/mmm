import { useState, useEffect } from "react";
import axios from "axios";

export default function Departments() {
  const [departments, setDepartments] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch departments
  useEffect(() => {
    async function fetchDepartments() {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get("/api/departments");
        setDepartments(res.data ?? []);
      } catch (err) {
        setError(
          err?.response?.data?.message || "Unable to load departments. Please try again."
        );
      } finally {
        setLoading(false);
      }
    }
    fetchDepartments();
  }, []);

  return (
    <>
      <section className="hero compact-hero">
        <img
          className="hero-bg"
          src="https://loremflickr.com/1600/900/university,lecture,hall?lock=222"
          alt="Modern university lecture hall"
          width={1600}
          height={900}
          style={{objectFit: 'cover'}}
        />
        <div className="container">
          <span className="eyebrow">Departments at GIKI</span>
          <h1>
            Diverse <span className="gradient-text">Academic Excellence</span>
          </h1>
          <p className="hero-subtitle">
            Explore GIKI's renowned departments, each driving innovation and shaping the leaders of tomorrow.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>
              Our <span className="gradient-text">Departments</span>
            </h2>
            <p>
              GIKI offers a world-class range of academic departments, led by distinguished scholars and designed for the pursuit of excellence. From engineering and computing to the sciences, each department pushes the boundaries of knowledge and technology.
            </p>
          </div>

          {loading ? (
            <div className="grid-3" style={{minHeight: "220px"}}>
              {[0,1,2].map(i => (
                <div className="card skeleton" key={i} style={{height: 210}}></div>
              ))}
            </div>
          ) : error ? (
            <div className="section-head">
              <p className="badge" style={{color: "#fff", background: "#c00"}}>
                {error}
              </p>
            </div>
          ) : (departments?.length === 0 ? (
            <div className="section-head">
              <p className="muted">
                No departments are currently listed. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid-3">
              {departments?.map((dept, idx) => (
                <div className="card" key={dept._id || idx} tabIndex={0}>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <img
                        src={`https://loremflickr.com/600/400/${encodeURIComponent(
                          dept.name ?? "department"
                        )}?lock=${idx+77}`}
                        alt={`Department of ${dept.name ?? "GIKI"}`}
                        width={84}
                        height={48}
                        style={{
                          borderRadius: '12px',
                          objectFit: 'cover',
                          boxShadow: '0 2px 10px rgba(32,60,128,0.14)'
                        }}
                      />
                    </div>
                    <div>
                      <h3>
                        {dept.name ?? "Unnamed Department"}
                      </h3>
                      <p className="muted" style={{fontWeight: 500}}>
                        Head: <span className="badge">{dept.head ?? "N/A"}</span>
                      </p>
                      <p>
                        { (dept.description || '').length > 160
                          ? (dept.description || '').slice(0,160) + "…"
                          : (dept.description || '')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{paddingBottom: '0'}}>
        <div className="container">
          <div className="section-head">
            <h2>
              Statistics & Impact
            </h2>
            <p>
              GIKI departments boast strong placement rates, impactful research, and a vibrant academic community.
            </p>
          </div>
          <div className="stats" aria-label="Department stats" style={{marginBottom: "28px"}}>
            <div>
              <span className="stat-value">98%</span>
              <span className="stat-label">Graduate Employability</span>
            </div>
            <div>
              <span className="stat-value">120+</span>
              <span className="stat-label">Faculty Members</span>
            </div>
            <div>
              <span className="stat-value">30+</span>
              <span className="stat-label">Research Labs</span>
            </div>
          </div>
        </div>
        {/* Diagonal section transition + SVG accent */}
        <svg
          width="100%"
          height="42"
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{display:'block'}}
        >
          <polygon points="0,42 1440,0 1440,42" fill="#FDBE34" opacity="0.12"/>
          <polyline points="0,42 1440,0" stroke="#25D366" strokeWidth="3" opacity="0.17" />
        </svg>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>
              Student Experience
            </h2>
            <p>
              Across departments, students engage in hands-on projects, interdisciplinary learning, and global exchanges. Discover the vibrant campus life and inspiring stories from GIKI.
            </p>
          </div>
          <div className="grid-3">
            <div className="testimonial-card">
              <img
                src="https://i.pravatar.cc/300?img=44"
                alt="Awais, student in Engineering"
                width={60}
                height={60}
                style={{
                  borderRadius: "50%", objectFit: "cover",
                  marginBottom: "14px"
                }}
              />
              <blockquote>
                “The Department of Mechanical Engineering challenged me and helped me secure a global internship. GIKI fosters innovation and teamwork every day.”
              </blockquote>
              <span className="pill">Awais — Engineering</span>
            </div>
            <div className="testimonial-card">
              <img
                src="https://i.pravatar.cc/300?img=26"
                alt="Mina, student in Computer Science"
                width={60}
                height={60}
                style={{
                  borderRadius: "50%", objectFit: "cover",
                  marginBottom: "14px"
                }}
              />
              <blockquote>
                “The Computer Science faculty are inspiring mentors. Projects here get published, and our hackathon team won a national award. This is real impact.”
              </blockquote>
              <span className="pill">Mina — Computer Science</span>
            </div>
            <div className="testimonial-card">
              <img
                src="https://i.pravatar.cc/300?img=38"
                alt="Danish, student in Materials Science"
                width={60}
                height={60}
                style={{
                  borderRadius: "50%", objectFit: "cover",
                  marginBottom: "14px"
                }}
              />
              <blockquote>
                “GIKI’s Materials Science department opened doors to research opportunities abroad. Collaborative labs and supportive professors made all the difference.”
              </blockquote>
              <span className="pill">Danish — Materials Science</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}