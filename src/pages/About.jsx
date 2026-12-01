
import './About.css';

function About() {
  return (
    <div className="about-page">

      <section className="page-banner">
        <div className="container">
          <span className="section-label">GET TO KNOW US</span>
          <h1>About Us</h1>
          <p>Learn more about who we are and what we do.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container about-grid">

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000"
              alt="Modern office workspace"
            />
          </div>

          <div className="about-content">
            <span className="section-label">OUR STORY</span>
            <h2>Focused on Quality and Building Trust</h2>

            <p>
              We started with a simple goal: to provide
              dependable services that make a real difference
              to our clients.
            </p>

            <p>
              We believe in honest communication, thoughtful
              planning and delivering work that meets
              expectations.
            </p>
          </div>

        </div>
      </section>

      <section className="about-values">
        <div className="container">

          <div className="section-heading">
            <span className="section-label">OUR APPROACH</span>
            <h2>What Matters to Us</h2>
          </div>

          <div className="service-grid">

            <div className="service-card">
              <h3>Quality</h3>
              <p>We focus on doing things properly and consistently.</p>
            </div>

            <div className="service-card">
              <h3>Integrity</h3>
              <p>We believe in transparent communication and trust.</p>
            </div>

            <div className="service-card">
              <h3>Commitment</h3>
              <p>We work towards delivering dependable results.</p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

export default About;
