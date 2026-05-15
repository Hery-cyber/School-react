import React, { useEffect } from "react";
import "./index.css";
import {
  FaPhone,
  FaEnvelope,
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaRss,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";

const Facilities = () => {
  useEffect(() => {
    const testDiv = document.createElement("div");
    testDiv.style.display = "none";
    testDiv.className = "container";
    document.body.appendChild(testDiv);

    if (
      window.getComputedStyle(testDiv).maxWidth === "none" ||
      window.getComputedStyle(testDiv).maxWidth === ""
    ) {
      const warning = document.createElement("div");
      warning.style.cssText =
        "position:fixed; top:0; left:0; width:100%; background:red; color:white; padding:15px; text-align:center; z-index:9999; font-weight:bold;";
      warning.innerHTML =
        '⚠️ STYLING NOT LOADED: Make sure "index.css" is inside your src folder.';
      document.body.prepend(warning);
    }

    document.body.removeChild(testDiv);
  }, []);

  return (
    <div id="top">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="contact-info">
            <FaPhone /> +91 8281359580 &nbsp;&nbsp;
            <FaEnvelope />{" "}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=mgmpublicschool.njaliakuzhy@yahoo.com"
              target="_blank"
              rel="noreferrer"
              style={{ color: "inherit", textDecoration: "none" }}
            >
              mgmpublicschool.njaliakuzhy@yahoo.com
            </a>
          </div>

          <div className="social-links">
            <a href="#">
              <FaFacebook />
            </a>
            <a href="#">
              <FaTwitter />
            </a>
            <a href="#">
              <FaYoutube />
            </a>
            <a href="#">
              <FaRss />
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="header">
        <div className="container nav-container">
          <div className="logo">
            <a href="/">
              <img src="/images/MGM_LOGO.png" alt="MGM Logo" />
            </a>
          </div>

          <ul className="nav-links">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/about">About Us</a>
            </li>
            <li>
              <a href="/classes">Classes</a>
            </li>
            <li className="active">
              <a href="/facilities">Facilities</a>
            </li>
            <li>
              <a href="/activities">Activities</a>
            </li>
            <li>
              <a href="/gallery">Gallery</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>

          <div className="nav-actions">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=mgmpublicschool.njaliakuzhy@yahoo.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Inquiry Now
            </a>
          </div>
        </div>
      </header>

      {/* Banner */}
      <div
        className="page-banner"
        style={{
          background:
            "linear-gradient(rgba(0,33,71,0.8), rgba(0,33,71,0.8)), url('https://mgmpublicschool.edu.in/wp-content/uploads/2019/05/DSC0123-scaled.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "100px 0",
          textAlign: "center",
          color: "white",
        }}
      >
        <h1 style={{ fontSize: "3rem" }}>Facilities & Campus</h1>
        <p>Providing the best-in-class infrastructure for our students.</p>
      </div>

      {/* Facilities Section */}
      <section className="section-padding container">
        <div className="section-title reveal active">
          <span></span>
          <h2>Our Infrastructure</h2>
        </div>

        <div className="card-grid">
          <div className="card reveal active">
            <div
              className="card-img"
              style={{
                backgroundImage:
                  "url('https://mgmpublicschool.edu.in/wp-content/uploads/2019/05/clab-1024x576.jpg')",
              }}
            ></div>

            <div className="card-body">
              <h3>Computer Lab</h3>
              <p>
                Modern computing facilities with high-speed internet to build
                early technical proficiency.
              </p>
            </div>
          </div>

          <div
            className="card reveal active"
            style={{ transitionDelay: "0.1s" }}
          >
            <div
              className="card-img"
              style={{
                backgroundImage:
                  "url('https://mgmpublicschool.edu.in/wp-content/uploads/2019/05/librry-1024x683.jpg')",
              }}
            ></div>

            <div className="card-body">
              <h3>Library</h3>
              <p>
                A vast repository of books, journals, and digital resources for
                curious minds.
              </p>
            </div>
          </div>

          <div
            className="card reveal active"
            style={{ transitionDelay: "0.2s" }}
          >
            <div
              className="card-img"
              style={{
                backgroundImage:
                  "url('https://mgmpublicschool.edu.in/wp-content/uploads/2019/05/Laboratories.jpg')",
              }}
            ></div>

            <div className="card-body">
              <h3>Science Laboratories</h3>
              <p>
                Separate, well-equipped labs for Physics, Chemistry, and Biology
                (Zoology/Botany).
              </p>
            </div>
          </div>
        </div>

        {/* Campus Highlights */}
        <div className="about-grid" style={{ marginTop: "80px" }}>
          <div className="reveal active">
            <h3>Campus Highlights</h3>

            <ul style={{ listStyle: "none", marginTop: "20px" }}>
              <li style={{ marginBottom: "15px" }}>
                <FaCheckCircle
                  style={{ color: "var(--accent)", marginRight: "10px" }}
                />
                3.381 Acre Sprawling Green Campus
              </li>

              <li style={{ marginBottom: "15px" }}>
                <FaCheckCircle
                  style={{ color: "var(--accent)", marginRight: "10px" }}
                />
                Large, Ventilated Classrooms
              </li>

              <li style={{ marginBottom: "15px" }}>
                <FaCheckCircle
                  style={{ color: "var(--accent)", marginRight: "10px" }}
                />
                Dedicated 3000+ sq.m Playground
              </li>

              <li style={{ marginBottom: "15px" }}>
                <FaCheckCircle
                  style={{ color: "var(--accent)", marginRight: "10px" }}
                />
                Safe and Monitored School Transport
              </li>
            </ul>
          </div>

          <div className="reveal active">
            <img
              src="/images/DSC0122-scaled.jpg"
              alt="Campus View"
              style={{
                width: "100%",
                borderRadius: "30px",
                boxShadow: "var(--shadow-lg)",
              }}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h3>MGM Public School</h3>

            <p style={{ marginTop: "20px", color: "#a0aec0" }}>
              Njaliakuzhy, Vakathanam, Kottayam, Kerala.
            </p>
          </div>

          <div>
            <h4>Contact Us</h4>

            <ul style={{ marginTop: "20px" }}>
              <li>
                <FaMapMarkerAlt /> Njaliakuzhy, Kerala
              </li>

              <li>
                <FaPhone /> +91 8281359580
              </li>

              <li>
                <FaEnvelope />{" "}
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=mgmpublicschool.njaliakuzhy@yahoo.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  mgmpublicschool.njaliakuzhy@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Facilities;