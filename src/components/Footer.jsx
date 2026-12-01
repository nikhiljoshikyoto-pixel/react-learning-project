import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-content">

        <div className="footer-about">
          <h2>Brand.</h2>
          <p>
            We help businesses grow with thoughtful
            solutions and quality services.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>info@example.com</p>
          <p>+91 98765 43210</p>
          <p>India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container">
          © 2026 Brand. All rights reserved.
        </div>
      </div>

    </footer>
  );
}

export default Footer;
