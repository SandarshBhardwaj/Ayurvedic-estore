import "./StorySection.css";

function StorySection() {
  return (
    <section className="story-section section">
      <div className="container story-container">
        <div className="story-image-wrapper">
          <img
            src="/images/Brand/our-story.webp"
            alt="Natural herbs and wellness ingredients"
            className="story-image"
          />
        </div>

        <div className="story-content">
          <span className="section-eyebrow">
            OUR STORY
          </span>

          <h2 className="section-title story-title">
            Wellness rooted
            <span>in tradition.</span>
          </h2>

          <p className="story-description">
            We believe that true wellness begins with nature. Our approach
            brings together traditional knowledge, carefully selected
            ingredients, and thoughtful modern practices.
          </p>

          <p className="story-description">
            Every formulation is created with the intention of making
            traditional wellness a simple and meaningful part of everyday
            life.
          </p>

          <a href="/about" className="story-link">
            Discover Our Story →
          </a>
        </div>
      </div>
    </section>
  );
}

export default StorySection;