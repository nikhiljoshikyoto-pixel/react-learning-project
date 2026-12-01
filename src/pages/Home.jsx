
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-page">

      <section className="home-hero">
        <div className="container">
          <div className="hero-content">

            <span className="section-label">
              WELCOME TO BRAND
            </span>

            <h1>
              Building Better
              <br />
              Solutions For Your
              <br />
              Business.
            </h1>

            <p>
              We provide reliable and practical solutions
              to help businesses move forward with
              confidence.
            </p>

            <Link to="/about" className="primary-btn">
              Discover More
            </Link>

          </div>
        </div>
      </section>

      <section className="home-intro section-padding">
        <div className="container intro-grid">

          <div>
            <span className="section-label">WHO WE ARE</span>
            <h2>Simple Ideas. Meaningful Results.</h2>
          </div>

          <div>
            <p>
              We believe good work starts with understanding
              your needs. Our approach focuses on quality,
              consistency and building long-term relationships.
            </p>

            <Link to="/about" className="text-link">
              More About Us →
            </Link>
          </div>

        </div>
      </section>

      <section className="home-services section-padding">
        <div className="container">

          <div className="section-heading">
            <span className="section-label">WHAT WE DO</span>
            <h2>Our Services</h2>
            <p>Practical services designed around your needs.</p>
          </div>

          <div className="service-grid">

            <div className="service-card">
              <span>01</span>
              <h3>Consulting</h3>
              <p>
                Get the right guidance and practical
                solutions for your business.
              </p>
            </div>

            <div className="service-card">
              <span>02</span>
              <h3>Development</h3>
              <p>
                Build reliable solutions with a focus
                on quality and performance.
              </p>
            </div>

            <div className="service-card">
              <span>03</span>
              <h3>Support</h3>
              <p>
                Get ongoing assistance to keep
                everything running smoothly.
              </p>
            </div>

          </div>

          <Link to="/services" className="text-link">
            View All Services →
          </Link>

        </div>
      </section>

      <section className="home-cta">
        <div className="container">
          <h2>Have a Project in Mind?</h2>
          <p>Let's discuss how we can help you.</p>
          <Link to="/contact" className="primary-btn">
            Contact Us
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;
