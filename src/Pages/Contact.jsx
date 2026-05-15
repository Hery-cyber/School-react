import { Link } from "react-router-dom";

function Contact() {
  return (
    <>
      {/* PAGE BANNER */}
      <div
        className="page-banner"
        style={{
          background:
            "linear-gradient(rgba(0,33,71,0.8), rgba(0,33,71,0.8))",
          padding: "80px 0",
          textAlign: "center",
          color: "white",
        }}
      >
        <h1 style={{ fontSize: "3rem" }}>
          Get In Touch
        </h1>

        <p>
          We are here to help and answer
          any questions you may have.
        </p>
      </div>

      {/* CONTACT SECTION */}
      <section className="section-padding container">
        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "1fr 1.5fr",
            gap: "60px",
          }}
        >
          {/* CONTACT INFO */}
          <div className="reveal active">
            <div className="section-title">
              <span></span>

              <h2>
                Contact Information
              </h2>
            </div>

            <div
              className="contact-methods"
              style={{ marginTop: "30px" }}
            >
              {/* ADDRESS */}
              <div
                className="method-card"
                style={{
                  display: "flex",
                  gap: "20px",
                  alignItems: "flex-start",
                  marginBottom: "30px",
                }}
              >
                <div
                  style={{
                    background:
                      "var(--accent)",
                    color: "white",
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent:
                      "center",
                    flexShrink: 0,
                  }}
                >
                  <i className="fas fa-map-marker-alt"></i>
                </div>

                <div>
                  <h5
                    style={{
                      marginBottom:
                        "5px",
                    }}
                  >
                    Our Address
                  </h5>

                  <p
                    style={{
                      color:
                        "var(--text-muted)",
                      fontSize:
                        "0.95rem",
                    }}
                  >
                    MGM Public School,
                    Njaliakuzhy,
                    Vakathanam,
                    Kottayam, Kerala -
                    686538
                  </p>
                </div>
              </div>

              {/* PHONE */}
              <div
                className="method-card"
                style={{
                  display: "flex",
                  gap: "20px",
                  alignItems: "flex-start",
                  marginBottom: "30px",
                }}
              >
                <div
                  style={{
                    background:
                      "var(--secondary)",
                    color:
                      "var(--primary)",
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent:
                      "center",
                    flexShrink: 0,
                  }}
                >
                  <i className="fas fa-phone"></i>
                </div>

                <div>
                  <h5
                    style={{
                      marginBottom:
                        "5px",
                    }}
                  >
                    Phone Number
                  </h5>

                  <p
                    style={{
                      color:
                        "var(--text-muted)",
                      fontSize:
                        "0.95rem",
                    }}
                  >
                    +91 8281359580 /
                    0481 2463580
                  </p>
                </div>
              </div>

              {/* EMAIL */}
              <div
                className="method-card"
                style={{
                  display: "flex",
                  gap: "20px",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    background:
                      "var(--primary)",
                    color: "white",
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent:
                      "center",
                    flexShrink: 0,
                  }}
                >
                  <i className="fas fa-envelope"></i>
                </div>

                <div>
                  <h5
                    style={{
                      marginBottom:
                        "5px",
                    }}
                  >
                    Email Us
                  </h5>

                  <p
                    style={{
                      color:
                        "var(--text-muted)",
                      fontSize:
                        "0.95rem",
                    }}
                  >
                    <a
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=mgmpublicschool.njaliakuzhy@yahoo.com"
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color:
                          "inherit",
                        textDecoration:
                          "none",
                      }}
                    >
                      mgmpublicschool.njaliakuzhy@yahoo.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="contact-container reveal active">
            <form className="form-grid">
              <div className="form-group">
                <label>
                  Full Name *
                </label>

                <input
                  type="text"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Email Address *
                </label>

                <input
                  type="email"
                  placeholder="Your Email"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>
                  Subject *
                </label>

                <input
                  type="text"
                  placeholder="Inquiry Subject"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>
                  Your Message *
                </label>

                <textarea
                  rows="6"
                  placeholder="How can we help you?"
                  required
                ></textarea>
              </div>

              <div
                className="full-width"
                style={{
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{
                    padding:
                      "15px 60px",
                    fontSize: "1.1rem",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Send Inquiry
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
            <h3>
              MGM Public School
            </h3>

            <p
              style={{
                marginTop: "20px",
                color: "#a0aec0",
              }}
            >
              Njaliakuzhy,
              Vakathanam,
              Kottayam, Kerala.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>

            <ul style={{ marginTop: "20px" }}>
              <li>
                <Link to="/">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about">
                  About
                </Link>
              </li>

              <li>
                <Link to="/activities">
                  Activities
                </Link>
              </li>

              <li>
                <Link to="/gallery">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact Us</h4>

            <ul style={{ marginTop: "20px" }}>
              <li>
                <i className="fas fa-map-marker-alt"></i>{" "}
                Njaliakuzhy,
                Kerala
              </li>

              <li>
                <i className="fas fa-phone"></i>{" "}
                +91 8281359580
              </li>

              <li>
                <i className="fas fa-envelope"></i>{" "}
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=mgmpublicschool.njaliakuzhy@yahoo.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "inherit",
                    textDecoration:
                      "none",
                  }}
                >
                  mgmpublicschool.njaliakuzhy@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2026 MGM Public School.
            All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default Contact;