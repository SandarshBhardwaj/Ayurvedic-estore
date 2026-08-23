import { Star } from "lucide-react";
import { testimonials } from "../../data/testimonials";
import "./Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials section">
      <div className="container">
        <div className="testimonials-header">
          <span className="section-eyebrow">
            CUSTOMER STORIES
          </span>

          <h2 className="section-title">
            Loved by our community.
          </h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="testimonial-card"
            >
              <div className="testimonial-rating">
                {Array.from(
                  { length: testimonial.rating },
                  (_, index) => (
                    <Star
                      key={index}
                      size={16}
                      fill="currentColor"
                    />
                  ),
                )}
              </div>

              <blockquote>
                “{testimonial.text}”
              </blockquote>

              <div className="testimonial-author">
                <strong>{testimonial.name}</strong>
                <span>{testimonial.location}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;