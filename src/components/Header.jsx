import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <div className="top-bar">
        <div className="container">
          <div className="contact-info">
            <span>📞 +91 8281359580</span>
            <span>✉️ mgmpublicschool.njaliakuzhy@yahoo.com</span>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container nav-container">
          <Link to="/" className="logo">
            <img src="/images/MGM_LOGO.png" alt="Logo" />
          </Link>

          <nav>
            <ul className="nav-links">
             <Link to="/home">Home</Link>
              <Link to="/gallery">Gallery</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
             <Link to="/activities">Activities</Link>

            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
