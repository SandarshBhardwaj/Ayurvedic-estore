import { Link } from "react-router-dom";
import "./Research.css";

function Research() {
  return (
    <main className="research-page">
      <section className="research-hero">
        <div className="container">
          <span className="section-eyebrow">
            OUR APPROACH
          </span>

          <h1 className="research-hero-title">
            Tradition,
            <span>with thoughtful care.</span>
          </h1>

          <p className="research-hero-description">
            We believe wellness products should be developed
            with respect for traditional knowledge and a
            careful approach to modern product development.
          </p>
        </div>
      </section>

      <section className="research-intro section">
        <div className="container research-intro-grid">
          <div>
            <span className="section-eyebrow">
              OUR PHILOSOPHY
            </span>

            <h2 className="section-title">
              Start with the
              <span>ingredients.</span>
            </h2>
          </div>

          <div className="research-intro-copy">
            <p>
              Our approach begins with understanding the
              ingredients we work with and the role they have
              traditionally played in wellness practices.
            </p>

            <p>
              We focus on thoughtful formulation, responsible
              sourcing, and consistency throughout the product
              experience.
            </p>
          </div>
        </div>
      </section>

      <section className="research-pillars section">
        <div className="container">
          <div className="research-section-heading">
            <span className="section-eyebrow">
              OUR PROCESS
            </span>

            <h2 className="section-title">
              From ingredient to formula.
            </h2>
          </div>

          <div className="research-pillars-grid">
            <article className="research-pillar">
              <span>01</span>

              <h3>Ingredient Selection</h3>

              <p>
                We consider ingredient quality, consistency,
                sourcing, and intended use when developing a
                product.
              </p>
            </article>

            <article className="research-pillar">
              <span>02</span>

              <h3>Thoughtful Formulation</h3>

              <p>
                Ingredients are brought together with attention
                to balance, intended use, and the overall
                product experience.
              </p>
            </article>

            <article className="research-pillar">
              <span>03</span>

              <h3>Quality Focus</h3>

              <p>
                We aim for consistency across sourcing,
                production, packaging, and the finished
                product.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="research-feature section">
        <div className="container research-feature-grid">
          <div className="research-feature-image">
            <img
              src="/images/Brand/research.webp"
              alt="Botanical ingredients used in wellness"
            />
          </div>

          <div className="research-feature-content">
            <span className="section-eyebrow">
              RESPONSIBLE WELLNESS
            </span>

            <h2 className="section-title">
              Care at every
              <span>stage.</span>
            </h2>

            <p>
              From choosing ingredients to presenting the final
              product, we believe that quality is built through
              attention to detail at every stage.
            </p>

            <p>
              Our goal is to create products that are easy to
              understand, thoughtfully presented, and designed
              to fit naturally into everyday routines.
            </p>

            <Link to="/shop" className="research-link">
              Explore Our Products →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Research;