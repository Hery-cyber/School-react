import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import "./index.css";

const email =
  "mgmpublicschool.njaliakuzhy@yahoo.com";

const mailLink =
  "https://mail.google.com/mail/?view=cm&fs=1&to=mgmpublicschool.njaliakuzhy@yahoo.com";

function Header() {
  return (
    <>
      <div className="top-bar">
        <div className="container">
          <div className="contact-info">
            <i className="fas fa-phone"></i> +91 8281359580 &nbsp;&nbsp;
            <i className="fas fa-envelope"></i>{" "}
            <a
              href={mailLink}
              target="_blank"
              rel="noreferrer"
              style={{
                color: "inherit",
                textDecoration: "none",
              }}
            >
              {email}
            </a>
          </div>

          <div className="social-links">
            <a href="#">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#">
              <i className="fab fa-youtube"></i>
            </a>
            <a href="#">
              <i className="fas fa-rss"></i>
            </a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container nav-container">
          <Link to="/" className="logo">
            <img
              src="/images/MGM_LOGO.png"
              alt="MGM Public School Logo"
            />
          </Link>

          <ul className="nav-links">
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/about">
                About Us{" "}
                <i
                  className="fas fa-chevron-down"
                  style={{ fontSize: "0.7rem" }}
                ></i>
              </Link>
              <ul className="dropdown">
                <li>
                  <Link to="/about?tab=info-1#school-info">School Info I</Link>
                </li>
                <li>
                  <Link to="/about?tab=info-2#school-info">School Info II</Link>
                </li>
                <li>
                  <Link to="/about?tab=disclosure#school-info">
                    Mandatory Public Disclosure
                  </Link>
                </li>
                <li>
                  <Link to="/about#management">Management</Link>
                </li>
                <li>
                  <Link to="/about#principal">
                    Principal&apos;s Message
                  </Link>
                </li>
                <li>
                  <Link to="/about#vision">Vision</Link>
                </li>
                <li>
                  <Link to="/about#mission">Mission</Link>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/classes">Classes</Link>
            </li>
            <li>
              <Link to="/facilities">Facilities</Link>
            </li>
            <li>
              <Link to="/activities">Activities</Link>
            </li>
            <li>
              <Link to="/gallery">
                Gallery{" "}
                <i
                  className="fas fa-chevron-down"
                  style={{ fontSize: "0.7rem" }}
                ></i>
              </Link>
              <ul className="dropdown">
                <li>
                  <Link to="/gallery">Campus Photos</Link>
                </li>
                <li>
                  <Link to="/gallery">Videos</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>

          <div className="nav-actions">
            <a
              href={mailLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Inquiry Now
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

function usePageEffects() {
  useEffect(() => {
    const reveal = () => {
      document.querySelectorAll(".reveal").forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < window.innerHeight - 150) {
          element.classList.add("active");
        }
      });
    };

    const handleScroll = () => {
      const backToTopBtn =
        document.getElementById("backToTop");

      if (window.pageYOffset > 300) {
        backToTopBtn?.classList.add("active");
      } else {
        backToTopBtn?.classList.remove("active");
      }

      reveal();
    };

    reveal();
    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);
}

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.hash.replace("#", "");

    window.setTimeout(() => {
      if (targetId) {
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 80);
  }, [location.pathname, location.search, location.hash]);

  return null;
}

function Home() {
  usePageEffects();

  useEffect(() => {
    let currentSlide = 0;
    const slides = document.querySelectorAll(".hero-slide");

    const slider = window.setInterval(() => {
      if (!slides.length) return;

      slides[currentSlide]?.classList.remove("active");
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide]?.classList.add("active");
    }, 5000);

    return () => window.clearInterval(slider);
  }, []);

  return (
    <>
      <section className="hero">
        <div
          className="hero-slide active"
          style={{
            backgroundImage:
              "url('/images/DSC0122-scaled.jpg')",
          }}
        ></div>
        <div
          className="hero-slide"
          style={{
            backgroundImage:
              "url('/images/DSC0123-scaled.jpg')",
          }}
        ></div>
        <div
          className="hero-slide"
          style={{
            backgroundImage:
              "url('/images/DSC0125-scaled.jpg')",
          }}
        ></div>

        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Shape Your Future</h1>
            <p>
              MGM Public School - Dedicated to the sacred memory of Mar
              Gregorious. Imparting quality education for a better tomorrow.
            </p>
            <Link to="/about" className="btn btn-primary">
              Discover More
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding container">
        <div className="about-grid">
          <div className="reveal active">
            <div className="section-title">
              <span></span>
              <h2>Welcome to MGM Public School</h2>
            </div>
            <h3>Imparting Quality Education Since 2000</h3>
            <p>
              MGM Public School is dedicated to the sacred memory of Mar
              Gregorious of Parumala. We maintain high academic standards
              affiliated with CBSE, New Delhi, focusing on character formation
              and holistic growth.
            </p>
            <div style={{ marginTop: "30px" }}>
              <Link to="/about" className="btn btn-primary">
                Our Story
              </Link>
              <Link
                to="/about?tab=disclosure#school-info"
                className="btn btn-secondary"
                style={{ marginLeft: "15px" }}
              >
                Public Disclosure
              </Link>
            </div>
          </div>

          <div
            className="reveal active"
            style={{ transitionDelay: "0.2s" }}
          >
            <img
              src="/images/DSC0123-scaled.jpg"
              alt="School Building"
              style={{
                width: "100%",
                borderRadius: "30px",
                boxShadow: "var(--shadow-lg)",
              }}
            />
          </div>
        </div>
      </section>

      <section
        className="section-padding bg-main"
        style={{ background: "#f8fafc" }}
      >
        <div className="container">
          <div className="section-title reveal">
            <span></span>
            <h2>Excellence at MGM</h2>
          </div>

          <div className="card-grid">
            <div className="card reveal">
              <div className="card-body">
                <i
                  className="fas fa-graduation-cap"
                  style={{
                    fontSize: "2.5rem",
                    color: "var(--accent)",
                    marginBottom: "20px",
                  }}
                ></i>
                <h4>Academic Roadmap</h4>
                <p>
                  Specialized Navodaya and Entrance coaching (Pearson) to
                  ensure global readiness.
                </p>
                <Link
                  to="/classes"
                  style={{
                    color: "var(--accent)",
                    fontWeight: 600,
                    display: "block",
                    marginTop: "15px",
                  }}
                >
                  Learn More <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            <div
              className="card reveal"
              style={{ transitionDelay: "0.1s" }}
            >
              <div className="card-body">
                <i
                  className="fas fa-microscope"
                  style={{
                    fontSize: "2.5rem",
                    color: "var(--secondary)",
                    marginBottom: "20px",
                  }}
                ></i>
                <h4>Advanced Infrastructure</h4>
                <p>
                  Well-equipped labs and a 3.38-acre sprawling campus for
                  holistic learning.
                </p>
                <Link
                  to="/facilities"
                  style={{
                    color: "var(--accent)",
                    fontWeight: 600,
                    display: "block",
                    marginTop: "15px",
                  }}
                >
                  Explore Campus <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            <div
              className="card reveal"
              style={{ transitionDelay: "0.2s" }}
            >
              <div className="card-body">
                <i
                  className="fas fa-palette"
                  style={{
                    fontSize: "2.5rem",
                    color: "var(--primary)",
                    marginBottom: "20px",
                  }}
                ></i>
                <h4>Vibrant Activities</h4>
                <p>
                  Science, IT, and Nature clubs that nurture curiosity and
                  creative expression.
                </p>
                <Link
                  to="/activities"
                  style={{
                    color: "var(--accent)",
                    fontWeight: 600,
                    display: "block",
                    marginTop: "15px",
                  }}
                >
                  View Clubs <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section-padding bg-main"
        style={{ background: "#edf2f7" }}
      >
        <div className="container">
          <div className="section-title reveal">
            <span></span>
            <h2>Latest News</h2>
          </div>

          <div className="card-grid">
            {[
              [
                "Inauguration of M.G.O.C.S.M & Moral Classes",
                "Commencement of the spiritual and moral education classes for the academic year 2023-24.",
              ],
              [
                "Environment Day Celebrations",
                "Celebrating greenery and awareness among our students for a sustainable future.",
              ],
              [
                "School Re-opening Day",
                "Welcoming our bright students back for another year of excellence and growth.",
              ],
            ].map(([title, text], index) => (
              <div
                className="card reveal"
                style={{
                  transitionDelay: `${index * 0.1}s`,
                }}
                key={title}
              >
                <div className="card-body">
                  <p
                    className="text-muted"
                    style={{
                      color: "var(--secondary)",
                      fontWeight: 600,
                    }}
                  >
                    JUNE 20, 2023
                  </p>
                  <h4 style={{ margin: "10px 0" }}>{title}</h4>
                  <p className="text-muted">{text}</p>
                  <a
                    href="#"
                    style={{
                      color: "var(--accent)",
                      display: "block",
                      marginTop: "15px",
                      fontWeight: 600,
                    }}
                  >
                    Read More <i className="fas fa-arrow-right"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <a href="#" className="btn btn-primary">
              See All News
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding container">
        <div style={{ textAlign: "center" }}>
          <h2>Guided by Excellence</h2>
          <p
            style={{
              color: "var(--text-muted)",
              marginTop: "10px",
            }}
          >
            Our leadership ensures every MGM student receives the best possible
            pedagogical care.
          </p>
          <Link
            to="/about#management"
            className="btn btn-primary"
            style={{ marginTop: "30px" }}
          >
            Meet Our Board
          </Link>
        </div>
      </section>

      <ManagementSection />
      <InquirySection />
    </>
  );
}

function ManagementSection() {
  const people = [
    [
      "/images/founder-e1559135184491.jpg",
      "Founder",
      "Rev. Fr. George John",
      "Founder Manager",
    ],
    [
      "/images/school_manager.jpg",
      "Manager",
      "H.H Baselious Marthoma Paulose II",
      "Manager",
    ],
    [
      "/images/managerincharge.jpg",
      "Manager in Charge",
      "H.G Dr. Yuhanon Mar Diascoros",
      "Manager in Charge",
    ],
    [
      "/images/fr-thomas.jpg",
      "Local Manager",
      "Local Manager",
      "Direction & Guidance",
    ],
  ];

  return (
    <section
      id="management"
      className="section-padding bg-main"
      style={{ background: "var(--primary)" }}
    >
      <div className="container">
        <div className="section-title reveal">
          <span style={{ background: "var(--secondary)" }}></span>
          <h2 style={{ color: "white" }}>Our Management</h2>
        </div>

        <div className="card-grid">
          {people.map(([src, alt, name, role], index) => (
            <div
              className="card reveal"
              style={{
                background: "rgba(255,255,255,0.05)",
                color: "white",
                border: "1px solid rgba(255,255,255,0.1)",
                transitionDelay: `${index * 0.1}s`,
              }}
              key={name}
            >
              <div
                className="card-body"
                style={{ textAlign: "center" }}
              >
                <img
                  src={src}
                  alt={alt}
                  style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    border: "3px solid var(--secondary)",
                    marginBottom: "20px",
                    objectFit: "cover",
                  }}
                />
                <h4>{name}</h4>
                <p style={{ color: "var(--secondary)" }}>{role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InquirySection() {
  return (
    <section id="contact" className="section-padding container">
      <div className="section-title reveal">
        <span></span>
        <h2>Get In Touch</h2>
      </div>

      <div className="contact-layout">
        <div className="contact-info-panel reveal active">
          <h3>Contact Information</h3>
          <p>
            Reach out to the school office for admissions, transport,
            certificates, appointments, or general enquiries.
          </p>

          <div className="contact-card-list">
            <a href="tel:+918281359580" className="contact-card">
              <i className="fas fa-phone"></i>
              <span>
                <strong>Phone</strong>
                +91 8281359580
              </span>
            </a>

            <a href={mailLink} target="_blank" rel="noreferrer" className="contact-card">
              <i className="fas fa-envelope"></i>
              <span>
                <strong>Email</strong>
                {email}
              </span>
            </a>

            <div className="contact-card">
              <i className="fas fa-map-marker-alt"></i>
              <span>
                <strong>Address</strong>
                Njaliakuzhy, Vakathanam, Kottayam, Kerala
              </span>
            </div>

            <div className="contact-card">
              <i className="fas fa-clock"></i>
              <span>
                <strong>Office Hours</strong>
                Monday to Friday, 9:00 AM - 4:00 PM
              </span>
            </div>
          </div>

          <div className="admission-note">
            <h4>Admissions Help</h4>
            <p>
              For admission enquiries, include the student&apos;s name,
              class applying for, parent contact number, and preferred time
              for a call back.
            </p>
          </div>
        </div>

        <div className="contact-container reveal">
          <form className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" placeholder="Your Name" required />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input type="email" placeholder="Your Email" required />
            </div>

            <div className="form-group">
              <label>Subject *</label>
              <input type="text" placeholder="Inquiry Subject" required />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" placeholder="Your Phone" />
            </div>

            <div className="form-group full-width">
              <label>Your Message *</label>
              <textarea
                rows="5"
                placeholder="How can we help you?"
                required
              ></textarea>
            </div>

            <div
              className="full-width"
              style={{ textAlign: "center", marginTop: "20px" }}
            >
              <button
                type="submit"
                className="btn btn-primary"
                style={{
                  padding: "15px 50px",
                  fontSize: "1.1rem",
                  border: "none",
                }}
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function PageBanner({ title, subtitle, image }) {
  return (
    <div
      className="page-banner"
      style={{
        background: image
          ? `linear-gradient(rgba(0,33,71,0.8), rgba(0,33,71,0.8)), url('${image}')`
          : "var(--primary)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "100px 0",
        textAlign: "center",
        color: "white",
      }}
    >
      <div className="container">
        <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>
          {title}
        </h1>
        <p style={{ opacity: 0.8, fontSize: "1.1rem" }}>{subtitle}</p>
      </div>
    </div>
  );
}

function About() {
  usePageEffects();

  const location = useLocation();
  const navigate = useNavigate();
  const queryTab = new URLSearchParams(location.search).get("tab");
  const [activeTab, setActiveTab] = useState(queryTab || "info-1");

  useEffect(() => {
    if (queryTab) setActiveTab(queryTab);
  }, [queryTab]);

  const changeTab = (tabId) => {
    setActiveTab(tabId);
    navigate(`/about?tab=${tabId}#school-info`, { replace: false });
    window.setTimeout(() => {
      document
        .getElementById("school-info")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <>
      <PageBanner
        title="About Our School"
        subtitle="Nurturing Excellence Since 2000"
        image="/images/DSC0123-scaled.jpg"
      />

      <section className="section-padding container">
        <div className="about-grid">
          <div className="reveal active">
            <div className="section-title">
              <span></span>
              <h2>MGM Public School</h2>
            </div>
            <p>
              MGM Public School is a sister concern of MGEMHSS, founded in the
              year 2000 and dedicated to the sacred memory of Mar Gregorious of
              Parumala. The school brings together disciplined academics,
              value-based education, and opportunities for every child to grow
              with confidence.
            </p>
            <p style={{ marginTop: "18px" }}>
              Affiliated with CBSE, New Delhi, MGM focuses on clear classroom
              learning, character formation, communication skills, leadership,
              environmental awareness, and creative expression. The campus at
              Njaliakuzhy provides a calm setting for meaningful school life.
            </p>
          </div>

          <div className="reveal active">
            <img
              src="/images/DSC0123-scaled.jpg"
              alt="School"
              style={{ width: "100%", borderRadius: "30px" }}
            />
          </div>
        </div>

        <div className="about-stats reveal active">
          {[
            ["2000", "Year Founded"],
            ["CBSE", "Affiliation"],
            ["3.381", "Acre Campus"],
            ["6", "School Buses"],
          ].map(([value, label]) => (
            <div className="about-stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <section id="vision" className="about-focus-section reveal active">
          <div className="section-title">
            <span></span>
            <h2>Our Vision</h2>
          </div>
          <div className="about-focus-card">
            <i className="fas fa-eye about-icon"></i>
            <div>
              <h3>A center of learning, values, and service</h3>
              <p>
                Our vision is to shape students who are academically strong,
                emotionally balanced, socially responsible, and spiritually
                grounded. MGM Public School aims to help children grow into
                confident citizens who respect knowledge, people, nature, and
                community.
              </p>
            </div>
          </div>
        </section>

        <section id="mission" className="about-focus-section reveal active">
          <div className="section-title">
            <span></span>
            <h2>Our Mission</h2>
          </div>
          <div className="about-focus-card mission">
            <i className="fas fa-bullseye about-icon"></i>
            <div>
              <h3>Quality education for a better tomorrow</h3>
              <p>
                Our mission is to provide disciplined academic training,
                character formation, life skills, leadership opportunities,
                and co-curricular exposure in a caring school environment. We
                encourage every learner to think clearly, act responsibly, and
                serve society with humility.
              </p>
            </div>
          </div>
        </section>

        <section
          id="principal"
          className="principal-card reveal active"
          style={{
            marginTop: "80px",
            background: "#0f172a",
            color: "white",
            padding: "60px",
            borderRadius: "40px",
          }}
        >
          <div className="section-title principal-title">
            <span></span>
            <h2>Principal&apos;s Message</h2>
          </div>
          <div className="principal-copy">
            <p style={{ fontStyle: "italic", fontSize: "1.2rem" }}>
              Education changes lives when knowledge, discipline, kindness,
              and curiosity move together. At MGM Public School, we help every
              student discover strengths, respect values, and prepare for a
              changing world.
            </p>
            <p style={{ marginTop: "18px" }}>
              Our teachers work to create a school culture where children feel
              guided, encouraged, and challenged. We believe that academic
              success is strongest when it is joined with good conduct,
              confidence, creativity, and concern for others.
            </p>
            <h5 style={{ marginTop: "20px" }}>Mrs. Sumany P Joy</h5>
            <p>Principal</p>
          </div>
        </section>

        <div id="school-info" style={{ marginTop: "100px" }}>
          <div className="section-title reveal active">
            <span></span>
            <h2>School Information</h2>
          </div>

          <div className="tabs-nav">
            {[
              ["info-1", "School Info I"],
              ["info-2", "School Info II"],
              ["disclosure", "Mandatory Public Disclosure"],
            ].map(([id, label]) => (
              <button
                type="button"
                className={
                  activeTab === id ? "tab-btn active" : "tab-btn"
                }
                onClick={() => changeTab(id)}
                key={id}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="tab-content active">
            {activeTab === "info-1" && (
              <div className="info-list">
                <div className="info-item">
                  <h5>School Name</h5>
                  <p>Mar Gregorios Memorial Public School</p>
                </div>
                <div className="info-item">
                  <h5>Affiliation</h5>
                  <p>CBSE New Delhi</p>
                </div>
                <div className="info-item">
                  <h5>School Category</h5>
                  <p>Co-educational English medium public school</p>
                </div>
                <div className="info-item">
                  <h5>Established</h5>
                  <p>2000</p>
                </div>
                <div className="info-item">
                  <h5>Location</h5>
                  <p>Njaliakuzhy, Vakathanam, Kottayam, Kerala</p>
                </div>
                <div className="info-item">
                  <h5>Educational Focus</h5>
                  <p>Academics, values, discipline, and holistic development</p>
                </div>
                <div className="info-item">
                  <h5>School Motto</h5>
                  <p>Quality education for a better tomorrow</p>
                </div>
                <div className="info-item">
                  <h5>Managed By</h5>
                  <p>School management guided by the MGM educational mission</p>
                </div>
                <div className="info-item">
                  <h5>Contact Email</h5>
                  <p>{email}</p>
                </div>
                <div className="info-item">
                  <h5>Contact Number</h5>
                  <p>+91 8281359580</p>
                </div>
              </div>
            )}

            {activeTab === "info-2" && (
              <div className="info-list">
                <div className="info-item">
                  <h5>Total Area</h5>
                  <p>3.381 Acre</p>
                </div>
                <div className="info-item">
                  <h5>Laboratories</h5>
                  <p>Physics, Chemistry, Biology, Computer Labs</p>
                </div>
                <div className="info-item">
                  <h5>Transport</h5>
                  <p>6 School Buses</p>
                </div>
                <div className="info-item">
                  <h5>Learning Spaces</h5>
                  <p>Classrooms, library, labs, activity spaces, and playground</p>
                </div>
                <div className="info-item">
                  <h5>Campus Environment</h5>
                  <p>Spacious, calm, and student-friendly campus atmosphere</p>
                </div>
                <div className="info-item">
                  <h5>Student Support</h5>
                  <p>Guidance for academics, conduct, activities, and growth</p>
                </div>
                <div className="info-item">
                  <h5>Co-curricular Areas</h5>
                  <p>Science, IT, nature, arts, sports, and cultural programs</p>
                </div>
                <div className="info-item">
                  <h5>Academic Support</h5>
                  <p>Regular class guidance, assessment support, and mentoring</p>
                </div>
                <div className="info-item">
                  <h5>Safety & Care</h5>
                  <p>Focus on discipline, supervision, hygiene, and student care</p>
                </div>
                <div className="info-item">
                  <h5>Entrance Guidance</h5>
                  <p>Foundation support and coaching-oriented academic planning</p>
                </div>
              </div>
            )}

            {activeTab === "disclosure" && (
              <div className="info-list">
                <div className="info-item">
                  <h5>Mandatory Public Disclosure</h5>
                  <p>CBSE related documents and certificates.</p>
                </div>
                <div className="info-item">
                  <h5>General Information</h5>
                  <p>School name, address, affiliation, establishment, and contact details.</p>
                </div>
                <div className="info-item">
                  <h5>Documents & Certificates</h5>
                  <p>Affiliation certificate, recognition documents, trust details, and safety records.</p>
                </div>
                <div className="info-item">
                  <h5>Result & Academic Information</h5>
                  <p>Academic calendar, school curriculum details, and board-related information.</p>
                </div>
                <div className="info-item">
                  <h5>Staff Information</h5>
                  <p>Teaching staff details, qualification information, and administrative contacts.</p>
                </div>
                <div className="info-item">
                  <h5>Infrastructure Details</h5>
                  <p>Campus area, classrooms, laboratories, library, transport, and facilities.</p>
                </div>
                <div className="info-item">
                  <h5>Fee & Admission</h5>
                  <p>Fee structure, admission guidance, and office support information.</p>
                </div>
                <div className="info-item">
                  <h5>Need Assistance?</h5>
                  <p>Contact the office for the latest official disclosure files.</p>
                </div>
                <div className="info-item">
                  <h5>Office Contact</h5>
                  <p>Phone: +91 8281359580 | Email: {email}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <ManagementSection />
    </>
  );
}

function Classes() {
  return (
    <>
      <PageBanner
        title="Classes"
        subtitle="Academic Roadmap"
        image="/images/DSC0122-scaled.jpg"
      />
      <section className="section-padding container">
        <div className="section-title">
          <span></span>
          <h2>Academic Roadmap</h2>
        </div>
        <div className="roadmap-container">
          {["KG", "Primary", "Middle", "Secondary"].map((level) => (
            <div className="roadmap-step" key={level}>
              <h5>{level}</h5>
              <p>Strong foundations for confident learning.</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Facilities() {
  return (
    <>
      <PageBanner
        title="Facilities"
        subtitle="Modern campus for holistic learning"
        image="/images/DSC0123-scaled.jpg"
      />
      <section className="section-padding container">
        <div className="card-grid">
          {[
            "Smart Classrooms",
            "Science Laboratories",
            "Computer Labs",
            "Library",
            "Sports Ground",
            "Transport",
          ].map((facility) => (
            <div className="card" key={facility}>
              <div className="card-body">
                <h4>{facility}</h4>
                <p>
                  Facilities designed to support academic and personal growth.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Activities() {
  return (
    <>
      <PageBanner
        title="Activities & Clubs"
        subtitle="Nurturing talent beyond the classroom"
        image="/images/DSC0122-scaled.jpg"
      />
      <section className="section-padding container">
        <div className="activities-grid">
          {[
            ["Science Club", "fas fa-microscope", "large"],
            ["IT Club", "fas fa-laptop-code", "tall"],
            ["Nature Club", "fas fa-leaf", ""],
            ["Arts", "fas fa-palette", ""],
            ["Sports", "fas fa-running", "wide"],
          ].map(([title, icon, size]) => (
            <div
              className={`activity-card ${size}`.trim()}
              key={title}
            >
              <i className={icon}></i>
              <h4>{title}</h4>
              <p>
                Student activities that build curiosity, confidence, and
                teamwork.
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Gallery() {
  return (
    <>
      <PageBanner
        title="Gallery"
        subtitle="Campus photos and memories"
        image="/images/DSC0125-scaled.jpg"
      />
      <section className="section-padding container">
        <div className="card-grid">
          {[
            "/images/DSC0122-scaled.jpg",
            "/images/DSC0123-scaled.jpg",
            "/images/DSC0125-scaled.jpg",
          ].map((src) => (
            <div className="card" key={src}>
              <img
                src={src}
                alt="MGM Public School campus"
                style={{
                  width: "100%",
                  height: "240px",
                  objectFit: "cover",
                }}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Contact() {
  return (
    <>
      <PageBanner
        title="Get In Touch"
        subtitle="We are here to help and answer your questions"
      />
      <InquirySection />
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>MGM Public School</h3>
          <p style={{ marginTop: "20px", color: "#a0aec0" }}>
            Njaliakuzhy, Vakathanam, Kottayam, Kerala. Dedicated to academic
            excellence since 2000.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul style={{ marginTop: "20px" }}>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/classes">Classes</Link>
            </li>
            <li>
              <Link to="/facilities">Facilities</Link>
            </li>
            <li>
              <Link to="/gallery">Gallery</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Contact Us</h4>
          <ul style={{ marginTop: "20px" }}>
            <li>
              <i className="fas fa-map-marker-alt"></i> Njaliakuzhy, Kerala
            </li>
            <li>
              <i className="fas fa-phone"></i> +91 8281359580
            </li>
            <li>
              <i className="fas fa-envelope"></i>{" "}
              <a
                href={mailLink}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                }}
              >
                {email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© Copyright MGM Public School 2026. All rights reserved.</p>
      </div>
    </footer>
  );
}

function BackToTop() {
  return (
    <a href="#top" className="back-to-top" id="backToTop">
      <i className="fas fa-chevron-up"></i>
    </a>
  );
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/index.html" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/about.html" element={<About />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/classes.html" element={<Classes />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/facilities.html" element={<Facilities />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/activities.html" element={<Activities />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/gallery.html" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contact.html" element={<Contact />} />
      </Routes>

      <Footer />
      <BackToTop />
    </>
  );
}
