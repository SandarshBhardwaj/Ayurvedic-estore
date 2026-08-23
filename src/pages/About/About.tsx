import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="container">
          <span className="section-eyebrow">
            ABOUT US
          </span>

          <h1 className="about-hero-title">
            Wellness rooted
            <span>in tradition.</span>
          </h1>

          <p className="about-hero-description">
            We believe everyday wellness should feel natural,
            thoughtful, and accessible.
          </p>
        </div>
      </section>

      <section className="about-story section">
        <div className="container about-story-grid">
          <div className="about-story-image">
            <img
              src="/images/Brand/about-story.webp"
              alt="Natural wellness ingredients"
            />
          </div>

          <div className="about-story-content">
            <span className="section-eyebrow">
              OUR PHILOSOPHY
            </span>

            <h2 className="section-title">
              Traditional wisdom,
              <span>thoughtfully approached.</span>
            </h2>

            <p>
              Our philosophy begins with respect for the knowledge
              passed down through traditional wellness practices.
            </p>

            <p>
              We aim to bring that philosophy into modern everyday
              life through carefully considered products,
              responsible sourcing, and a focus on quality.
            </p>

            <Link to="/shop" className="about-link">
              Explore Our Products →
            </Link>
          </div>
        </div>
      </section>

      <section className="about-values section">
        <div className="container">
          <div className="about-values-header">
            <span className="section-eyebrow">
              WHAT WE BELIEVE
            </span>

            <h2 className="section-title">
              Simple principles.
              <span>Meaningful wellness.</span>
            </h2>
          </div>

          <div className="about-values-grid">
            <article className="about-value">
              <span>01</span>
              <h3>Nature First</h3>
              <p>
                We value thoughtfully selected ingredients and
                a closer relationship with nature.
              </p>
            </article>

            <article className="about-value">
              <span>02</span>
              <h3>Quality Matters</h3>
              <p>
                Every part of the product experience should
                reflect care and consistency.
              </p>
            </article>

            <article className="about-value">
              <span>03</span>
              <h3>Keep It Simple</h3>
              <p>
                Wellness should fit naturally into everyday
                routines rather than making them complicated.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;