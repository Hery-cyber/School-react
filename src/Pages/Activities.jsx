import { Link } from "react-router-dom";

function Activities() {
  return (
    <>
      {/* PAGE BANNER */}
      <div
        className="page-banner"
        style={{
          background:
            "linear-gradient(rgba(39,174,96,0.8), rgba(0,33,71,0.9)), url('/images/DSC0122-scaled.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "100px 0",
          textAlign: "center",
          color: "white",
        }}
      >
        <div className="container">
          <h1
            style={{
              fontSize: "3rem",
              marginBottom: "10px",
            }}
          >
            Activities & Clubs
          </h1>

          <p
            style={{
              opacity: "0.8",
              fontSize: "1.1rem",
            }}
          >
            Nurturing Talent Beyond the
            Classroom
          </p>
        </div>
      </div>

      {/* ACTIVITIES SECTION */}
      <section className="section-padding container">
        <div className="section-title reveal active">
          <span></span>
          <h2>School Clubs</h2>
        </div>

        <div className="activities-grid">
          {/* SCIENCE CLUB */}
          <div className="activity-card large reveal active">
            <i className="fas fa-microscope"></i>

            <div
              className="card-tag"
              style={{
                background: "#27ae60",
                color: "white",
                display: "inline-block",
                padding: "5px 15px",
                borderRadius: "20px",
                fontSize: "0.8rem",
                marginBottom: "15px",
              }}
            >
              Environment Focus
            </div>

            <h4>Science Club</h4>

            <p>
              Engaging students in organic
              gardening projects, pollution
              awareness campaigns, and
              innovative waste disposal
              initiatives.
            </p>
          </div>

          {/* IT CLUB */}
          <div
            className="activity-card tall reveal active"
            style={{
              transitionDelay: "0.1s",
            }}
          >
            <i className="fas fa-laptop-code"></i>

            <h4>IT Club</h4>

            <p>
              Digital empowerment through
              software painting competitions,
              IT quizzes, and coding
              foundation classes.
            </p>
          </div>

          {/* MATHS CLUB */}
          <div
            className="activity-card reveal active"
            style={{
              transitionDelay: "0.2s",
            }}
          >
            <i className="fas fa-calculator"></i>

            <h4>Maths Club</h4>

            <p>
              Talent examinations and logical
              reasoning challenges to foster
              competitive excellence.
            </p>
          </div>

          {/* NATURE CLUB */}
          <div
            className="activity-card reveal active"
            style={{
              transitionDelay: "0.3s",
            }}
          >
            <i className="fas fa-seedling"></i>

            <h4>Nature Club</h4>

            <p>
              Campus beautification and
              sustainability projects that
              instill a deep respect for the
              environment.
            </p>
          </div>

          {/* KALASAHITYA */}
          <div
            className="activity-card wide reveal active"
            style={{
              transitionDelay: "0.4s",
            }}
          >
            <i className="fas fa-pen-nib"></i>

            <h4>Kalasahitya Vedi</h4>

            <p>
              Literature, arts, and creative
              writing. Responsible for
              publishing our school magazines
              and model newspapers.
            </p>
          </div>
        </div>

        {/* SATURDAY SPECIALS */}
        <div
          className="saturday-specials reveal active"
          style={{
            marginTop: "100px",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <h3
              style={{
                color: "var(--secondary)",
                fontSize: "2.2rem",
                marginBottom: "10px",
              }}
            >
              Saturday Special Training
            </h3>

            <p
              style={{
                opacity: "0.8",
                maxWidth: "600px",
                margin: "0 auto",
              }}
            >
              Our unique weekend programs
              ensure students develop artistic
              and athletic skills without
              missing regular academic hours.
            </p>
          </div>

          <div className="specials-grid">
            {/* KUNGFU */}
            <div className="special-item">
              <i className="fas fa-user-ninja"></i>

              <h4>Kungfu</h4>

              <p
                style={{
                  fontSize: "0.8rem",
                  opacity: "0.7",
                }}
              >
                Self defense & Discipline
              </p>
            </div>

            {/* DANCE */}
            <div className="special-item">
              <i className="fas fa-music"></i>

              <h4>Dance</h4>

              <p
                style={{
                  fontSize: "0.8rem",
                  opacity: "0.7",
                }}
              >
                Classical & Modern
              </p>
            </div>

            {/* DRAWING */}
            <div className="special-item">
              <i className="fas fa-palette"></i>

              <h4>Drawing</h4>

              <p
                style={{
                  fontSize: "0.8rem",
                  opacity: "0.7",
                }}
              >
                Fine Arts Mastery
              </p>
            </div>

            {/* PAINTING */}
            <div className="special-item">
              <i className="fas fa-brush"></i>

              <h4>Painting</h4>

              <p
                style={{
                  fontSize: "0.8rem",
                  opacity: "0.7",
                }}
              >
                Creative Expression
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h3>MGM Public School</h3>

            <p
              style={{
                marginTop: "20px",
                color: "#a0aec0",
              }}
            >
              Njaliakuzhy, Vakathanam,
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
                <Link to="/facilities">
                  Facilities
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
            <h4>Contact</h4>

            <ul style={{ marginTop: "20px" }}>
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
                    textDecoration: "none",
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

export default Activities;