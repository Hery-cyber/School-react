import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function About() {

  const [activeTab, setActiveTab] =
    useState("info-1");

  useEffect(() => {

    const urlParams =
      new URLSearchParams(window.location.search);

    const tab = urlParams.get("tab");

    if (tab) {
      setActiveTab(tab);
    }

    const backToTopBtn =
      document.getElementById("backToTop");

    const handleScroll = () => {

      if (window.pageYOffset > 300) {
        backToTopBtn?.classList.add("active");
      } else {
        backToTopBtn?.classList.remove("active");
      }

    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  return (
    <>

      {/* PAGE BANNER */}

      <div
        className="page-banner"
        style={{
          background:
            "linear-gradient(rgba(0,33,71,0.8), rgba(0,33,71,0.8)), url('/images/DSC0123-scaled.jpg')",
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
            About Our School
          </h1>

          <p
            style={{
              opacity: "0.8",
              fontSize: "1.1rem",
            }}
          >
            Nurturing Excellence Since 2000
          </p>

        </div>

      </div>

      {/* ABOUT SECTION */}

      <section className="section-padding container">

        <div className="about-grid">

          <div>

            <div className="section-title">

              <span></span>

              <h2>MGM Public School</h2>

            </div>

            <p>
              MGM Public School is a sister
              Concern of MGEMHSS, founded in
              the year 2000.
            </p>

            <p style={{ marginTop: "15px" }}>
              The school intends to impart
              quality education and holistic
              development.
            </p>

          </div>

          <div>

            <img
              src="/images/DSC0123-scaled.jpg"
              alt="School"
              style={{
                width: "100%",
                borderRadius: "30px",
              }}
            />

          </div>

        </div>

        {/* VISION */}

        <div
          id="vision"
          className="vision-mission-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "1fr 1fr",
            gap: "40px",
            marginTop: "80px",
          }}
        >

          <div
            className="vision-card"
            style={{
              background: "#f8fafc",
              padding: "40px",
              borderRadius: "30px",
            }}
          >

            <i
              className="fas fa-eye"
              style={{
                fontSize: "2.5rem",
                color: "#2563eb",
                marginBottom: "20px",
              }}
            ></i>

            <h3>Our Vision</h3>

            <p>
              To be a center of excellence in
              education and values.
            </p>

          </div>

          <div
            className="mission-card"
            style={{
              background: "#f8fafc",
              padding: "40px",
              borderRadius: "30px",
            }}
          >

            <i
              className="fas fa-bullseye"
              style={{
                fontSize: "2.5rem",
                color: "#0ea5e9",
                marginBottom: "20px",
              }}
            ></i>

            <h3>Our Mission</h3>

            <p>
              Focusing on academic excellence,
              character building and leadership.
            </p>

          </div>

        </div>

        {/* PRINCIPAL */}

        <div
          id="principal"
          className="principal-message"
          style={{
            marginTop: "80px",
            background: "#0f172a",
            color: "white",
            padding: "60px",
            borderRadius: "40px",
            display: "flex",
            alignItems: "center",
            gap: "50px",
          }}
        >

          <img
            src="/images/founder-e1559135184491.jpg"
            alt="Principal"
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />

          <div>

            <h3
              style={{
                color: "#38bdf8",
                marginBottom: "10px",
              }}
            >
              Principal's Message
            </h3>

            <p
              style={{
                fontStyle: "italic",
                fontSize: "1.2rem",
              }}
            >
              Education changes lives and
              builds future leaders.
            </p>

            <h5
              style={{
                marginTop: "20px",
              }}
            >
              Mrs. Sumany P Joy
            </h5>

            <p>Principal</p>

          </div>

        </div>

        {/* TABS */}

        <div
          id="school-info"
          style={{
            marginTop: "100px",
          }}
        >

          <div className="tabs-nav">

            <button
              className={
                activeTab === "info-1"
                  ? "tab-btn active"
                  : "tab-btn"
              }
              onClick={() =>
                setActiveTab("info-1")
              }
            >
              School Info I
            </button>

            <button
              className={
                activeTab === "info-2"
                  ? "tab-btn active"
                  : "tab-btn"
              }
              onClick={() =>
                setActiveTab("info-2")
              }
            >
              School Info II
            </button>

            <button
              className={
                activeTab === "disclosure"
                  ? "tab-btn active"
                  : "tab-btn"
              }
              onClick={() =>
                setActiveTab("disclosure")
              }
            >
              Public Disclosure
            </button>

          </div>

          {/* TAB 1 */}

          {activeTab === "info-1" && (

            <div className="tab-content active">

              <div className="detail-card">

                <h6>School Name</h6>

                <p>
                  Mar Gregorios Memorial
                  Public School
                </p>

              </div>

              <div className="detail-card">

                <h6>Affiliation</h6>

                <p>CBSE New Delhi</p>

              </div>

              <div className="detail-card">

                <h6>Established</h6>

                <p>2000</p>

              </div>

            </div>

          )}

          {/* TAB 2 */}

          {activeTab === "info-2" && (

            <div className="tab-content active">

              <div className="detail-card">

                <h6>Total Area</h6>

                <p>3.381 Acre</p>

              </div>

              <div className="detail-card">

                <h6>Laboratories</h6>

                <p>
                  Physics, Chemistry,
                  Biology, Computer Labs
                </p>

              </div>

              <div className="detail-card">

                <h6>Transport</h6>

                <p>6 School Buses</p>

              </div>

            </div>

          )}

          {/* TAB 3 */}

          {activeTab === "disclosure" && (

            <div className="tab-content active">

              <div className="detail-card">

                <h6>
                  Mandatory Public
                  Disclosure
                </h6>

                <p>
                  CBSE related documents and
                  certificates.
                </p>

                <a
                  href="http://mgmpublicschool.edu.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  View Documents
                </a>

              </div>

            </div>

          )}

        </div>

      </section>

      {/* MANAGEMENT */}

      <section
        id="management"
        className="section-padding"
        style={{
          background: "#0f172a",
        }}
      >

        <div className="container">

          <div className="section-title">

            <h2 style={{ color: "white" }}>
              Our Management
            </h2>

          </div>

          <div className="card-grid">

            <div className="card">

              <div
                className="card-body"
                style={{
                  textAlign: "center",
                }}
              >

                <img
                  src="/images/founder-e1559135184491.jpg"
                  alt="Founder"
                  className="profile"
                />

                <h4
                  style={{
                    color: "white",
                  }}
                >
                  Rev. Fr. George John
                </h4>

                <p>Founder Manager</p>

              </div>

            </div>

            <div className="card">

              <div
                className="card-body"
                style={{
                  textAlign: "center",
                }}
              >

                <img
                  src="/images/school_manager.jpg"
                  alt="Manager"
                  className="profile"
                />

                <h4
                  style={{
                    color: "white",
                  }}
                >
                  H.H Baselious Marthoma
                </h4>

                <p>Manager</p>

              </div>

            </div>

            <div className="card">

              <div
                className="card-body"
                style={{
                  textAlign: "center",
                }}
              >

                <img
                  src="/images/managerincharge.jpg"
                  alt="Manager"
                  className="profile"
                />

                <h4
                  style={{
                    color: "white",
                  }}
                >
                  H.G Dr. Yuhanon
                </h4>

                <p>Manager In Charge</p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* BACK TO TOP */}

      <a
        href="#top"
        className="back-to-top"
        id="backToTop"
      >

        <i className="fas fa-chevron-up"></i>

      </a>

    </>
  );
}