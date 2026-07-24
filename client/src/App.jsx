import { NavLink, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Departments from "./pages/Departments.jsx";
import Contact from "./pages/Contact.jsx";
import Admin from "./pages/Admin.jsx";

export default function App() {
  return (
    <>
      <header className="nav-bar sticky glassmorphic">
        <div className="container nav-container">
          <div className="brand" aria-label="GIKI University Brand">
            mmm
          </div>
          <nav aria-label="Primary Navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              About
            </NavLink>
            <NavLink
              to="/departments"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Departments
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Contact
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer className="footer-links">
        <div className="container footer-container">
          <nav aria-label="Footer Navigation">
            <NavLink to="/" className="footer-link">
              Home
            </NavLink>
            <NavLink to="/about" className="footer-link">
              About
            </NavLink>
            <NavLink to="/departments" className="footer-link">
              Departments
            </NavLink>
            <NavLink to="/contact" className="footer-link">
              Contact
            </NavLink>
          </nav>
          <p className="footer-copy" aria-label="Copyright notice">
            &copy; {new Date().getFullYear()} GIKI University. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}