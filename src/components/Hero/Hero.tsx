import "./Hero.css";
import { Link } from "react-router-dom";
function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        
        <div className="hero-content">
          <span className="hero-eyebrow">
            ROOTED IN NATURE
          </span>

          <h1 className="hero-title">
            Wellness,
            <span> the natural way.</span>
          </h1>

          <p className="hero-description">
            Thoughtfully crafted wellness solutions inspired by traditional
            wisdom and backed by modern care.
          </p>

          <div className="hero-actions">
            <Link to="/shop" className="hero-primary-button">
              Shop Now
            </Link>

            <Link to="/about" className="hero-secondary-button">
              Our Story
            </Link>
          </div>
        </div>

        <div className="hero-visual">
  <img
    src="/images/Hero/hero-main.webp"
    alt="Natural wellness ingredients"
    className="hero-image"
  />
</div>

      </div>
    </section>
  );
}

export default Hero;