// src/App.jsx

import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const slides = [
    "/images/DSC0122-scaled.jpg",
    "/images/DSC0123-scaled.jpg",
    "/images/DSC0125-scaled.jpg",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [showTop, setShowTop] = useState(false);

  // HERO SLIDER
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // SCROLL EFFECTS
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);

      const reveals = document.querySelectorAll(".reveal");

      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="container top-flex">
          <div className="contact-info">
            <span>📞 +91 8281359580</span>
            <span>📧 mgmpublicschool.njaliakuzhy@yahoo.com</span>
          </div>

          <div className="social-links">
            <a href="#">
              <i className="fab fa-facebook-f"></i>
            </a>

            <a href="#">
              <i className="fab fa-twitter"></i>
            </a>

            <a href="#">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="header">
        <div className="container nav-container">
          <div className="logo">
            <img src="/images/MGM_LOGO.png" alt="School Logo" />
          </div>

          <ul className="nav-links">
            <li>
              <a href="#home">Home</a>
            </li>

            <li>
              <a href="#about">About</a>
            </li>

            <li>
              <a href="#news">News</a>
            </li>

            <li>
              <a href="#management">Management</a>
            </li>

            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=mgmpublicschool.njaliakuzhy@yahoo.com"
            className="btn btn-primary"
          >
            Inquiry Now
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${
              currentSlide === index ? "active" : ""
            }`}
            style={{
              backgroundImage: `url(${slide})`,
            }}
          />
        ))}

        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Shape Your Future</h1>

            <p>
              MGM Public School is dedicated to excellence in education,
              discipline, leadership, and student success.
            </p>

            <a href="#about" className="btn btn-primary">
              Discover More
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section-padding" id="about">
        <div className="container about-grid">
          <div className="reveal">
            <div className="section-title">
              <span></span>

              <h2>Welcome to MGM Public School</h2>
            </div>

            <h3>Excellence Since 2000</h3>

            <p>
              MGM Public School focuses on academic excellence and holistic
              student development through modern education and values.
            </p>

            <div className="button-group">
              <a href="#contact" className="btn btn-primary">
                Contact Us
              </a>
            </div>
          </div>

          <div className="reveal">
            <img
              src="/images/DSC0123-scaled.jpg"
              alt="School Building"
              className="about-image"
            />
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="section-padding news-section" id="news">
        <div className="container">
          <div className="section-title reveal">
            <span></span>

            <h2>Latest News</h2>
          </div>

          <div className="card-grid">
            <div className="card reveal">
              <div className="card-body">
                <h3>Environment Day Celebration</h3>

                <p>
                  Students participated in eco-friendly activities and tree
                  planting programs.
                </p>
              </div>
            </div>

            <div className="card reveal">
              <div className="card-body">
                <h3>School Reopening</h3>

                <p>
                  Welcoming students back for another successful academic year.
                </p>
              </div>
            </div>

            <div className="card reveal">
              <div className="card-body">
                <h3>Moral Classes Started</h3>

                <p>
                  Moral and spiritual education classes have commenced for all
                  students.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MANAGEMENT */}
      <section className="section-padding management-section" id="management">
        <div className="container">
          <div className="section-title reveal">
            <span></span>

            <h2>Our Management</h2>
          </div>

          <div className="card-grid">
            <div className="card reveal">
              <div className="card-body center">
                <img
                  src="/images/founder-e1559135184491.jpg"
                  alt="Founder"
                  className="profile-image"
                />

                <h3>Rev. Fr. George John</h3>

                <p>Founder Manager</p>
              </div>
            </div>

            <div className="card reveal">
              <div className="card-body center">
                <img
                  src="/images/school_manager.jpg"
                  alt="Manager"
                  className="profile-image"
                />

                <h3>H.H Baselious Marthoma Paulose II</h3>

                <p>Manager</p>
              </div>
            </div>

            <div className="card reveal">
              <div className="card-body center">
                <img
                  src="/images/managerincharge.jpg"
                  alt="Manager"
                  className="profile-image"
                />

                <h3>H.G Dr. Yuhanon Mar Diascoros</h3>

                <p>Manager In Charge</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section-padding" id="contact">
        <div className="container">
          <div className="section-title reveal">
            <span></span>

            <h2>Get In Touch</h2>
          </div>

          <div className="contact-container reveal">
            <form className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your Email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Subject"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Phone Number"
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="message">Message</label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                ></textarea>
              </div>

              <div className="full-width">
                <button type="submit" className="btn btn-primary submit-btn">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h3>MGM Public School</h3>

            <p>
              Dedicated to excellence in education and holistic student
              development.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>

            <ul>
              <li>
                <a href="#about">About</a>
              </li>

              <li>
                <a href="#news">News</a>
              </li>

              <li>
                <a href="#management">Management</a>
              </li>

              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>

            <p>📞 +91 8281359580</p>

            <p>📧 mgmpublicschool.njaliakuzhy@yahoo.com</p>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 MGM Public School. All Rights Reserved.
        </div>
      </footer>

      {/* BACK TO TOP */}
      <a
        href="#home"
        className={`back-to-top ${showTop ? "active" : ""}`}
      >
        ↑
      </a>
    </>
  );
}

export default App;