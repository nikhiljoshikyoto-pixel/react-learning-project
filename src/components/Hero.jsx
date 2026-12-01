
import './Hero.css';

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          Build Something
          <span> Amazing With React</span>
        </h1>

        <p>
          Create modern, responsive and beautiful
          websites using React.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Get Started
          </button>

          <button className="secondary-btn">
            Learn More
          </button>
        </div>

      </div>

    </section>
  );
}

export default Hero;
